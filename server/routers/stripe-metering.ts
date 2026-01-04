/**
 * Stripe Metering Router - REST endpoints para metering billing
 */

import { Router } from 'express';
import { stripeMeteringService } from '../services/stripe';

const router = Router();

/**
 * POST /api/stripe/customer
 * Criar customer no Stripe
 */
router.post('/customer', async (req, res) => {
  try {
    const { email, name, metadata } = req.body;

    if (!email || !name) {
      return res.status(400).json({ error: 'Email and name are required' });
    }

    const customer = await stripeMeteringService.createCustomer(email, name, metadata);

    res.json({
      success: true,
      customer_id: customer.id,
      email: customer.email,
      name: customer.name,
    });
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    res.status(500).json({ error: 'Failed to create customer' });
  }
});

/**
 * GET /api/stripe/customer/:customerId
 * Obter informações do customer
 */
router.get('/customer/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;

    const customer = await stripeMeteringService.getCustomer(customerId);

    const cust = customer as any;
    res.json({
      success: true,
      customer_id: cust.id,
      email: cust.email,
      name: cust.name,
      created: cust.created,
    });
  } catch (error) {
    console.error('Error getting customer:', error);
    res.status(500).json({ error: 'Failed to get customer' });
  }
});

/**
 * POST /api/stripe/usage
 * Registrar uso de serviço
 */
router.post('/usage', async (req, res) => {
  try {
    const { customerId, subscriptionItemId, quantity, timestamp } = req.body;

    if (!customerId || !subscriptionItemId || !quantity) {
      return res.status(400).json({
        error: 'customerId, subscriptionItemId, and quantity are required',
      });
    }

    const usageRecord = await stripeMeteringService.recordUsage(
      customerId,
      subscriptionItemId,
      quantity,
      timestamp
    );

    res.json({
      success: true,
      quantity,
      timestamp: usageRecord.timestamp,
    });
  } catch (error) {
    console.error('Error recording usage:', error);
    res.status(500).json({ error: 'Failed to record usage' });
  }
});

/**
 * POST /api/stripe/subscription
 * Criar subscription com metering billing
 */
router.post('/subscription', async (req, res) => {
  try {
    const { customerId, priceId, meterName } = req.body;

    if (!customerId || !priceId) {
      return res.status(400).json({
        error: 'customerId and priceId are required',
      });
    }

    const subscription = await stripeMeteringService.createMeteringSubscription(
      customerId,
      priceId,
      meterName || 'service_usage'
    );

    res.json({
      success: true,
      subscription_id: subscription.id,
      customer_id: subscription.customer,
      status: subscription.status,
      items: subscription.items.data.map(item => ({
        id: item.id,
        price_id: item.price.id,
      })),
    });
  } catch (error) {
    console.error('Error creating subscription:', error);
    res.status(500).json({ error: 'Failed to create subscription' });
  }
});

/**
 * GET /api/stripe/invoices/:customerId
 * Listar invoices
 */
router.get('/invoices/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;
    const { limit = 10 } = req.query;

    const invoices = await stripeMeteringService.listInvoices(
      customerId,
      parseInt(limit as string)
    );

    res.json({
      success: true,
      count: invoices.length,
      invoices: invoices.map(invoice => ({
        id: invoice.id,
        number: invoice.number,
        amount_due: invoice.amount_due,
        amount_paid: invoice.amount_paid,
        status: invoice.status,
        due_date: invoice.due_date,
        created: invoice.created,
        hosted_invoice_url: invoice.hosted_invoice_url,
      })),
    });
  } catch (error) {
    console.error('Error listing invoices:', error);
    res.status(500).json({ error: 'Failed to list invoices' });
  }
});

/**
 * POST /api/stripe/invoice
 * Criar invoice manualmente
 */
router.post('/invoice', async (req, res) => {
  try {
    const { customerId, items } = req.body;

    if (!customerId || !items || !Array.isArray(items)) {
      return res.status(400).json({
        error: 'customerId and items array are required',
      });
    }

    const invoice = await stripeMeteringService.createInvoice(customerId, items);

    res.json({
      success: true,
      invoice_id: invoice.id,
      amount_total: (invoice as any).amount_total,
      status: invoice.status,
      hosted_url: invoice.hosted_invoice_url,
    });
  } catch (error) {
    console.error('Error creating invoice:', error);
    res.status(500).json({ error: 'Failed to create invoice' });
  }
});

/**
 * POST /api/stripe/webhook
 * Webhook para eventos do Stripe
 */
router.post('/webhook', async (req, res) => {
  try {
    const signature = req.headers['stripe-signature'] as string;
    const secret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!secret) {
      return res.status(500).json({ error: 'Webhook secret not configured' });
    }

    if (!signature) {
      return res.status(400).json({ error: 'Missing stripe-signature header' });
    }

    // Verificar assinatura
    const event = stripeMeteringService.getWebhookSignature(
      req.body,
      signature,
      secret
    );

    // Processar eventos

    switch (event.type) {
      case 'invoice.payment_succeeded':
        break;

      case 'invoice.payment_failed':
        break;

      case 'billing_portal.session.created':
        break;

      case 'billing_portal.session.created':
        break;

      default:
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({ error: 'Webhook verification failed' });
  }
});

export default router;
