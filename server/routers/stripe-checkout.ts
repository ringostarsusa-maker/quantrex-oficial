/**
 * Stripe Checkout Router - Gerencia sessões de checkout
 */

import { z } from "zod";
import { router, publicProcedure } from "../_core/trpc";
import Stripe from "stripe";

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not configured");
    }
    _stripe = new Stripe(key);
  }
  return _stripe;
}

// Definir planos com preços do Stripe
const PLANS = {
  startup: {
    name: "Startup",
    priceId: process.env.STRIPE_STARTUP_PRICE_ID || "price_startup",
    amount: 29900, // R$299 em centavos
    currency: "brl",
  },
  professional: {
    name: "Professional",
    priceId: process.env.STRIPE_PROFESSIONAL_PRICE_ID || "price_professional",
    amount: 89900, // R$899 em centavos
    currency: "brl",
  },
  enterprise: {
    name: "Enterprise",
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID || "price_enterprise",
    amount: 0, // Customizado - não tem preço fixo
    currency: "brl",
  },
};

export const stripeCheckoutRouter = router({
  createCheckoutSession: publicProcedure
    .input(
      z.object({
        planId: z.enum(["startup", "professional", "enterprise"]),
        email: z.string().email().optional(),
        successUrl: z.string().url(),
        cancelUrl: z.string().url(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const plan = PLANS[input.planId];

        // Para Enterprise, redirecionar para formulário de contato
        if (input.planId === "enterprise") {
          return {
            success: true,
            redirectUrl: "/contact?plan=enterprise",
            message: "Redirecionando para formulário de contato...",
          };
        }

        // Criar sessão de checkout
        const session = await getStripe().checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price: plan.priceId,
              quantity: 1,
            },
          ],
          mode: "subscription" as const,
          success_url: input.successUrl,
          cancel_url: input.cancelUrl,
          customer_email: input.email,
          locale: "pt-BR",
          billing_address_collection: "auto",
          subscription_data: {
            metadata: {
              plan: input.planId,
              email: input.email || "",
            },
          },
        });

        return {
          success: true,
          sessionId: session.id,
          url: session.url,
        };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return {
          success: false,
          error: errorMessage,
        };
      }
    }),

  // Verificar status da sessão
  getCheckoutSession: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      try {
        const session = await getStripe().checkout.sessions.retrieve(input.sessionId);
        return {
          success: true,
          status: session.payment_status,
          paymentStatus: session.payment_status,
          subscriptionId: session.subscription,
          customerId: session.customer,
        };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        return {
          success: false,
          error: errorMessage,
        };
      }
    }),

  // Listar preços disponíveis
  getPrices: publicProcedure.query(async () => {
    try {
      const prices = await getStripe().prices.list({
        limit: 100,
      });

      return {
        success: true,
        prices: prices.data.map((price) => ({
          id: price.id,
          productId: price.product,
          amount: price.unit_amount,
          currency: price.currency,
          recurring: price.recurring,
        })),
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      return {
        success: false,
        error: errorMessage,
      };
    }
  }),
});
