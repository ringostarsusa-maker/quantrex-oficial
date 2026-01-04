/**
 * Stripe Webhook Service - Processa eventos de pagamento
 */

import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { sendPaymentConfirmationEmail, sendPaymentFailedEmail } from "./email";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL || "",
  process.env.VITE_SUPABASE_ANON_KEY || ""
);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export interface StripeWebhookEvent {
  type: string;
  data: {
    object: any;
  };
}

/**
 * Processar evento de checkout completado
 */
export async function handleCheckoutSessionCompleted(
  session: Stripe.Checkout.Session
) {
  try {
    const customerId = session.customer as string;
    const subscriptionId = session.subscription as string;
    const email = session.customer_email;

    if (!customerId || !subscriptionId) {
      console.error("Missing customer or subscription ID");
      return { success: false, error: "Missing IDs" };
    }

    // Obter informações da subscrição
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    const sub = subscription as any;

    // Extrair plano do metadata
    const planId = (subscription.metadata?.plan as string) || "professional";

    // Buscar ou criar usuário pelo email
    const { data: user, error: userError } = await supabase.auth.admin.listUsers();

    if (userError) {
      console.error("Error fetching users:", userError);
      return { success: false, error: "User lookup failed" };
    }

    // Encontrar usuário pelo email
    const targetUser = user.users.find((u: any) => u.email === email);

    if (!targetUser) {
      console.error("User not found:", email);
      return { success: false, error: "User not found" };
    }

    // Salvar subscrição no banco de dados
    const { error: subscriptionError } = await supabase
      .from("subscriptions")
      .upsert(
        {
          user_id: targetUser.id,
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId,
          plan_id: planId,
          status: subscription.status,
          current_period_start: new Date(sub.current_period_start * 1000),
          current_period_end: new Date(sub.current_period_end * 1000),
          metadata: subscription.metadata,
        },
        { onConflict: "stripe_subscription_id" }
      );

    if (subscriptionError) {
      console.error("Error saving subscription:", subscriptionError);
      return { success: false, error: subscriptionError.message };
    }

    return { success: true, userId: targetUser.id, planId };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error handling checkout session:", errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Processar evento de subscrição atualizada
 */
export async function handleSubscriptionUpdated(
  subscription: Stripe.Subscription
) {
  try {
    const subscriptionId = subscription.id;
    const sub = subscription as any;

    // Atualizar subscrição no banco de dados
    const { error } = await supabase
      .from("subscriptions")
      .update({
        status: subscription.status,
        current_period_start: new Date(sub.current_period_start * 1000),
        current_period_end: new Date(sub.current_period_end * 1000),
        cancel_at_period_end: subscription.cancel_at_period_end,
        canceled_at: subscription.canceled_at
          ? new Date(subscription.canceled_at * 1000)
          : null,
        metadata: subscription.metadata,
      })
      .eq("stripe_subscription_id", subscriptionId);

    if (error) {
      console.error("Error updating subscription:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error handling subscription update:", errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Processar evento de subscrição deletada
 */
export async function handleSubscriptionDeleted(
  subscription: Stripe.Subscription
) {
  try {
    const subscriptionId = subscription.id;

    // Atualizar subscrição como cancelada
    const { error } = await supabase
      .from("subscriptions")
      .update({
        status: "canceled",
        ended_at: new Date(),
      })
      .eq("stripe_subscription_id", subscriptionId);

    if (error) {
      console.error("Error deleting subscription:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error handling subscription deletion:", errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Processar evento de invoice pago
 */
export async function handleInvoicePaid(invoice: Stripe.Invoice) {
  try {
    const invoiceId = invoice.id;
    const inv = invoice as any;
    const subscriptionId = inv.subscription as string;

    if (!subscriptionId) {
      console.error("No subscription ID in invoice");
      return { success: false, error: "No subscription ID" };
    }

    // Buscar subscription_id do banco de dados
    const { data: subscription, error: subError } = await supabase
      .from("subscriptions")
      .select("id, user_id, plan_id")
      .eq("stripe_subscription_id", subscriptionId)
      .single();

    if (subError || !subscription) {
      console.error("Subscription not found:", subError);
      return { success: false, error: "Subscription not found" };
    }

    // Salvar histórico de pagamento
    const { error: paymentError } = await supabase
      .from("payment_history")
      .upsert(
        {
          subscription_id: subscription.id,
          stripe_invoice_id: invoiceId,
          amount_paid: invoice.amount_paid || 0,
          currency: invoice.currency,
          status: "paid",
          paid_at: new Date(),
          due_date: invoice.due_date
            ? new Date((invoice.due_date as number) * 1000)
            : null,
        },
        { onConflict: "stripe_invoice_id" }
      );

    if (paymentError) {
      console.error("Error saving payment history:", paymentError);
      return { success: false, error: paymentError.message };
    }

    // Buscar dados do usuário para enviar email
    const { data: userData } = await supabase.auth.admin.getUserById(
      subscription.user_id
    );

    if (userData?.user?.email) {
      const nextBillingDate = new Date();
      nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);

      // Enviar email de confirmação
      await sendPaymentConfirmationEmail(
        userData.user.email,
        userData.user.user_metadata?.name || "Cliente",
        invoiceId,
        invoice.amount_paid || 0,
        invoice.currency,
        subscription.plan_id.charAt(0).toUpperCase() +
          subscription.plan_id.slice(1),
        "Plano ativo com todos os recursos",
        nextBillingDate
      );
    }

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error handling invoice paid:", errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Processar evento de invoice falho
 */
export async function handleInvoiceFailed(invoice: Stripe.Invoice) {
  try {
    const invoiceId = invoice.id;
    const inv = invoice as any;
    const subscriptionId = inv.subscription as string;

    if (!subscriptionId) {
      console.error("No subscription ID in invoice");
      return { success: false, error: "No subscription ID" };
    }

    // Buscar subscription_id do banco de dados
    const { data: subscription, error: subError } = await supabase
      .from("subscriptions")
      .select("id, user_id, plan_id")
      .eq("stripe_subscription_id", subscriptionId)
      .single();

    if (subError || !subscription) {
      console.error("Subscription not found:", subError);
      return { success: false, error: "Subscription not found" };
    }

    // Atualizar status da subscrição para past_due
    const { error: updateError } = await supabase
      .from("subscriptions")
      .update({ status: "past_due" })
      .eq("id", subscription.id);

    if (updateError) {
      console.error("Error updating subscription status:", updateError);
      return { success: false, error: updateError.message };
    }

    // Salvar histórico de pagamento com status failed
    const { error: paymentError } = await supabase
      .from("payment_history")
      .upsert(
        {
          subscription_id: subscription.id,
          stripe_invoice_id: invoiceId,
          amount_paid: 0,
          currency: invoice.currency,
          status: "failed",
          due_date: invoice.due_date
            ? new Date((invoice.due_date as number) * 1000)
            : null,
        },
        { onConflict: "stripe_invoice_id" }
      );

    if (paymentError) {
      console.error("Error saving payment history:", paymentError);
      return { success: false, error: paymentError.message };
    }

    // Buscar dados do usuário para enviar email
    const { data: userData } = await supabase.auth.admin.getUserById(
      subscription.user_id
    );

    if (userData?.user?.email) {
      // Enviar email de falha
      await sendPaymentFailedEmail(
        userData.user.email,
        userData.user.user_metadata?.name || "Cliente",
        subscription.plan_id.charAt(0).toUpperCase() +
          subscription.plan_id.slice(1),
        `${process.env.VITE_APP_URL || "https://quantrex.com"}/billing`
      );
    }

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Error handling invoice failed:", errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Validar assinatura do webhook
 */
export function validateWebhookSignature(
  body: string,
  signature: string,
  secret: string
): StripeWebhookEvent | null {
  try {
    const event = stripe.webhooks.constructEvent(body, signature, secret);
    return event as StripeWebhookEvent;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Webhook signature verification failed:", errorMessage);
    return null;
  }
}
