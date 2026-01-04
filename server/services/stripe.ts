/**
 * Stripe Service - Metering Billing Integration
 * Integração com Stripe para cobrar por uso de serviços
 */

import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
}

export const stripe = new Stripe(stripeSecretKey || '', {
  apiVersion: '2025-12-15.clover' as any,
});

/**
 * Stripe Metering Service
 */
export const stripeMeteringService = {
  /**
   * Registrar uso de serviço para metering billing
   */
  async recordUsage(
    customerId: string,
    subscriptionItemId: string,
    quantity: number,
    timestamp?: number
  ) {
    try {
      const usageRecord = await stripe.billing.meterEvents.create({
        event_name: 'service_usage',
        payload: {
          stripe_customer_id: customerId,
          value: quantity.toString(),
        },
        timestamp: timestamp || Math.floor(Date.now() / 1000),
      });

      return usageRecord;
    } catch (error) {
      console.error('Error recording usage:', error);
      throw error;
    }
  },

  /**
   * Criar subscription com metering billing
   */
  async createMeteringSubscription(
    customerId: string,
    priceId: string,
    meterName: string
  ) {
    try {
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [
          {
            price: priceId,
          },
        ],
        billing_cycle_anchor: Math.floor(Date.now() / 1000),
      });

      return subscription;
    } catch (error) {
      console.error('Error creating metering subscription:', error);
      throw error;
    }
  },

  /**
   * Obter uso registrado para um período
   */
  async getUsageForPeriod(
    subscriptionItemId: string,
    startTime: number,
    endTime: number
  ) {
    try {
      // Nota: Stripe billing.meterEvents.list não está disponível na API
      // Retornar array vazio por enquanto
      return [];
    } catch (error) {
      console.error('Error getting usage for period:', error);
      throw error;
    }
  },

  /**
   * Criar customer no Stripe
   */
  async createCustomer(email: string, name: string, metadata?: Record<string, string>) {
    try {
      const customer = await stripe.customers.create({
        email,
        name,
        metadata,
      });

      return customer;
    } catch (error) {
      console.error('Error creating Stripe customer:', error);
      throw error;
    }
  },

  /**
   * Obter customer do Stripe
   */
  async getCustomer(customerId: string) {
    try {
      const customer = await stripe.customers.retrieve(customerId);
      return customer;
    } catch (error) {
      console.error('Error retrieving customer:', error);
      throw error;
    }
  },

  /**
   * Criar invoice manualmente
   */
  async createInvoice(customerId: string, items: Array<{ description: string; amount: number }>) {
    try {
      const invoice = await stripe.invoices.create({
        customer: customerId,
        collection_method: 'send_invoice',
        days_until_due: 30,
      });

      // Adicionar items à invoice
      for (const item of items) {
        await stripe.invoiceItems.create({
          customer: customerId,
          invoice: invoice.id,
          description: item.description,
          amount: Math.round(item.amount * 100), // Converter para centavos
        });
      }

      // Finalizar e enviar invoice
      const finalizedInvoice = await stripe.invoices.finalizeInvoice(invoice.id);
      await stripe.invoices.sendInvoice(invoice.id);

      return finalizedInvoice;
    } catch (error) {
      console.error('Error creating invoice:', error);
      throw error;
    }
  },

  /**
   * Listar invoices de um customer
   */
  async listInvoices(customerId: string, limit = 10) {
    try {
      const invoices = await stripe.invoices.list({
        customer: customerId,
        limit,
      });

      return invoices.data;
    } catch (error) {
      console.error('Error listing invoices:', error);
      throw error;
    }
  },

  /**
   * Obter webhook signature
   */
  getWebhookSignature(body: string | Buffer, signature: string, secret: string) {
    try {
      const event = stripe.webhooks.constructEvent(body, signature, secret);
      return event;
    } catch (error) {
      console.error('Webhook signature verification failed:', error);
      throw error;
    }
  },
};

export default stripe;
