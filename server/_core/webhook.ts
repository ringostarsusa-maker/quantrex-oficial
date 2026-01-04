/**
 * Webhook Handler - Processa eventos Stripe
 */

import { Request, Response } from "express";
import {
  handleCheckoutSessionCompleted,
  handleSubscriptionUpdated,
  handleSubscriptionDeleted,
  handleInvoicePaid,
  handleInvoiceFailed,
  validateWebhookSignature,
} from "../services/stripe-webhook";

export async function handleStripeWebhook(req: Request, res: Response) {
  const signature = req.headers["stripe-signature"] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

  if (!signature) {
    res.status(400).json({ error: "Missing stripe-signature header" });
    return;
  }

  // Validar assinatura do webhook
  const event = validateWebhookSignature(
    req.body,
    signature,
    webhookSecret
  );

  if (!event) {
    res.status(400).json({ error: "Invalid webhook signature" });
    return;
  }

  try {
    // Processar diferentes tipos de eventos
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const result = await handleCheckoutSessionCompleted(session);
        if (!result.success) {
          console.error("Error handling checkout session:", result.error);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object;
        const result = await handleSubscriptionUpdated(subscription);
        if (!result.success) {
          console.error("Error handling subscription update:", result.error);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const result = await handleSubscriptionDeleted(subscription);
        if (!result.success) {
          console.error("Error handling subscription deletion:", result.error);
        }
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object;
        const result = await handleInvoicePaid(invoice);
        if (!result.success) {
          console.error("Error handling invoice paid:", result.error);
        }
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object;
        const result = await handleInvoiceFailed(invoice);
        if (!result.success) {
          console.error("Error handling invoice failed:", result.error);
        }
        break;
      }

      default:
    }

    // Retornar sucesso para Stripe
    res.json({ received: true });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Webhook error:", errorMessage);
    res.status(500).json({ error: errorMessage });
  }
}
