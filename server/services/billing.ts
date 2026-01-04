/**
 * Billing Service - Gerenciar Stripe invoices e consumo de Claude
 */

import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

const supabase = createClient(
  process.env.SUPABASE_URL || '',
  process.env.SUPABASE_ANON_KEY || ''
);

export interface InvoiceData {
  id: string;
  number: string;
  date: Date;
  amount: number;
  status: string;
  customerId: string;
}

export interface ClaudeConsumption {
  date: Date;
  tokensUsed: number;
  costUSD: number;
  requestCount: number;
}

export interface BillingMetrics {
  monthlyRevenue: number;
  totalInvoices: number;
  claudeConsumption: ClaudeConsumption[];
  invoices: InvoiceData[];
  revenueByMonth: Array<{ month: string; revenue: number }>;
}

/**
 * Buscar invoices do Stripe
 */
export async function getStripeInvoices(customerId: string, limit = 10): Promise<InvoiceData[]> {
  try {
    const invoices = await stripe.invoices.list({
      customer: customerId,
      limit,
    });

    return invoices.data.map(invoice => ({
      id: invoice.id,
      number: invoice.number || 'N/A',
      date: new Date(invoice.created * 1000),
      amount: (invoice.amount_paid || 0) / 100, // Converter de centavos para dólares
      status: invoice.status || 'draft',
      customerId: invoice.customer as string,
    }));
  } catch (error) {
    console.error('Error fetching Stripe invoices:', error);
    return [];
  }
}

/**
 * Buscar consumo de Claude do banco de dados
 */
export async function getClaudeConsumption(userId: string, days = 30): Promise<ClaudeConsumption[]> {
  try {
    const { data, error } = await supabase
      .from('billing_usage')
      .select('created_at, tokens_used, cost_usd, request_count')
      .eq('user_id', userId)
      .eq('service', 'claude')
      .gte('created_at', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString())
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map((row: any) => ({
      date: new Date(row.created_at),
      tokensUsed: row.tokens_used || 0,
      costUSD: row.cost_usd || 0,
      requestCount: row.request_count || 0,
    }));
  } catch (error) {
    console.error('Error fetching Claude consumption:', error);
    return [];
  }
}

/**
 * Buscar receita mensal
 */
export async function getMonthlyRevenue(userId: string, months = 12): Promise<Array<{ month: string; revenue: number }>> {
  try {
    const { data, error } = await supabase
      .from('billing_invoices')
      .select('created_at, amount_paid')
      .eq('user_id', userId)
      .gte('created_at', new Date(Date.now() - months * 30 * 24 * 60 * 60 * 1000).toISOString())
      .order('created_at', { ascending: false });

    if (error) throw error;

    // Agrupar por mês
    const grouped: Record<string, number> = {};
    (data || []).forEach((row: any) => {
      const date = new Date(row.created_at);
      const month = date.toISOString().slice(0, 7); // YYYY-MM
      grouped[month] = (grouped[month] || 0) + (row.amount_paid || 0);
    });

    return Object.entries(grouped).map(([month, revenue]) => ({
      month,
      revenue,
    }));
  } catch (error) {
    console.error('Error fetching monthly revenue:', error);
    return [];
  }
}

/**
 * Buscar métricas de faturamento completas
 */
export async function getBillingMetrics(userId: string, stripeCustomerId: string): Promise<BillingMetrics> {
  try {
    const [invoices, claudeConsumption, revenueByMonth] = await Promise.all([
      getStripeInvoices(stripeCustomerId),
      getClaudeConsumption(userId),
      getMonthlyRevenue(userId),
    ]);

    const monthlyRevenue = revenueByMonth[0]?.revenue || 0;
    const totalInvoices = invoices.length;

    return {
      monthlyRevenue,
      totalInvoices,
      claudeConsumption,
      invoices,
      revenueByMonth,
    };
  } catch (error) {
    console.error('Error getting billing metrics:', error);
    return {
      monthlyRevenue: 0,
      totalInvoices: 0,
      claudeConsumption: [],
      invoices: [],
      revenueByMonth: [],
    };
  }
}

/**
 * Rastrear consumo de Claude
 */
export async function trackClaudeUsage(
  userId: string,
  tokensUsed: number,
  costUSD: number
): Promise<void> {
  try {
    await supabase.from('billing_usage').insert({
      user_id: userId,
      service: 'claude',
      tokens_used: tokensUsed,
      cost_usd: costUSD,
      created_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error tracking Claude usage:', error);
  }
}
