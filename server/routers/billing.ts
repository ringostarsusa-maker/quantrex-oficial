/**
 * Billing Router - Pay-as-you-go tracking
 * Tracks API usage, calculates costs with 25% markup
 */

import { z } from "zod";
import { router, protectedProcedure } from "../_core/trpc";
import { getDb } from "../db";
import {
  billingAccounts,
  usageLogs,
  billingMeters,
  monthlyInvoices,
  servicePricing,
} from "../../drizzle/schema-billing";
import { eq, and, gte, lte, sum } from "drizzle-orm";

const MARKUP_PERCENT = 25; // 25% markup on all costs

export const billingRouter = router({
  /**
   * Track API usage - called whenever an API is used
   */
  trackUsage: protectedProcedure
    .input(
      z.object({
        service: z.string(), // 'claude', 'webhook', 'email', etc
        connector: z.string().optional(),
        action: z.string().optional(),
        costBase: z.number().positive(), // Real cost from API in USD
        metadata: z.record(z.string(), z.any()).optional(),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const userId = ctx.user.id;

      // Calculate final cost with 25% markup
      const costFinal = input.costBase * (1 + MARKUP_PERCENT / 100);

      // Get or create billing account
      let billingAccount = await db
        .select()
        .from(billingAccounts)
        .where(eq(billingAccounts.userId, userId))
        .limit(1);

      let billingAccountId = billingAccount[0]?.id;

      if (!billingAccountId) {
        // Create new billing account
        const result = await db.insert(billingAccounts).values({
          userId,
          trialActive: true,
          trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        });
        billingAccountId = (result as any)[0]?.insertId || 1;
      }

      // Insert usage log
      const usageLogResult = await db.insert(usageLogs).values({
        userId,
        billingAccountId,
        service: input.service,
        connector: input.connector,
        action: input.action,
        costBase: input.costBase.toString(),
        markupPercent: MARKUP_PERCENT.toString(),
        costFinal: costFinal.toString(),
        metadata: input.metadata ? JSON.stringify(input.metadata) : null,
      });

      const usageLogId = (usageLogResult as any)[0]?.insertId || 1;

      // Create billing meter event for Stripe
      await db.insert(billingMeters).values({
        billingAccountId,
        usageLogId,
        eventName: "api_call",
        value: Math.round(costFinal * 100).toString(), // Convert to cents
        synced: false,
      });

      return {
        success: true,
        usageLogId,
        costBase: input.costBase,
        costFinal,
        markupPercent: MARKUP_PERCENT,
      };
    }),

  /**
   * Get billing account details
   */
  getBillingAccount: protectedProcedure.query(async ({ ctx }: any) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const userId = ctx.user.id;

    const account = await db
      .select()
      .from(billingAccounts)
      .where(eq(billingAccounts.userId, userId))
      .limit(1);

    return account[0] || null;
  }),

  /**
   * Get usage logs for current month
   */
  getMonthlyUsage: protectedProcedure.query(async ({ ctx }: any) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const userId = ctx.user.id;
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const logs = await db
      .select()
      .from(usageLogs)
      .where(
        and(
          eq(usageLogs.userId, userId),
          gte(usageLogs.timestamp, monthStart),
          lte(usageLogs.timestamp, monthEnd)
        )
      )
      .orderBy(usageLogs.timestamp);

    // Group by service
    const byService: Record<string, any> = {};
    let totalCostBase = 0;
    let totalCostFinal = 0;

    logs.forEach((log) => {
      const service = log.service;
      const costBase = parseFloat(log.costBase);
      const costFinal = parseFloat(log.costFinal);

      if (!byService[service]) {
        byService[service] = {
          service,
          count: 0,
          costBase: 0,
          costFinal: 0,
        };
      }

      byService[service].count += 1;
      byService[service].costBase += costBase;
      byService[service].costFinal += costFinal;

      totalCostBase += costBase;
      totalCostFinal += costFinal;
    });

    return {
      month: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`,
      totalCostBase,
      totalCostFinal,
      totalMarkup: totalCostFinal - totalCostBase,
      markupPercent: MARKUP_PERCENT,
      byService: Object.values(byService),
      logCount: logs.length,
    };
  }),

  /**
   * Get usage breakdown by service
   */
  getUsageBreakdown: protectedProcedure
    .input(
      z.object({
        days: z.number().default(30),
      })
    )
    .query(async ({ input, ctx }: any) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const userId = ctx.user.id;
      const startDate = new Date(Date.now() - input.days * 24 * 60 * 60 * 1000);

      const logs = await db
        .select()
        .from(usageLogs)
        .where(
          and(
            eq(usageLogs.userId, userId),
            gte(usageLogs.timestamp, startDate)
          )
        );

      // Group by service and date
      const byServiceAndDate: Record<string, Record<string, number>> = {};

      logs.forEach((log) => {
        const service = log.service;
        const date = new Date(log.timestamp)
          .toISOString()
          .split("T")[0];

        if (!byServiceAndDate[service]) {
          byServiceAndDate[service] = {};
        }

        if (!byServiceAndDate[service][date]) {
          byServiceAndDate[service][date] = 0;
        }

        byServiceAndDate[service][date] += parseFloat(log.costFinal);
      });

      return byServiceAndDate;
    }),

  /**
   * Get trial status
   */
  getTrialStatus: protectedProcedure.query(async ({ ctx }: any) => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const userId = ctx.user.id;

    const account = await db
      .select()
      .from(billingAccounts)
      .where(eq(billingAccounts.userId, userId))
      .limit(1);

    if (!account[0]) {
      return null;
    }

    const trialEndsAt = account[0].trialEndsAt;
    const now = new Date();
    const daysRemaining = trialEndsAt
      ? Math.ceil((trialEndsAt.getTime() - now.getTime()) / (24 * 60 * 60 * 1000))
      : 0;

    return {
      trialActive: account[0].trialActive,
      trialEndsAt,
      daysRemaining: Math.max(0, daysRemaining),
      percentageRemaining: Math.max(
        0,
        Math.min(100, (daysRemaining / 7) * 100)
      ),
    };
  }),

  /**
   * Get monthly invoice
   */
  getMonthlyInvoice: protectedProcedure
    .input(
      z.object({
        month: z.string(), // 'YYYY-MM'
      })
    )
    .query(async ({ input, ctx }: any) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const userId = ctx.user.id;

      // Get billing account
      const account = await db
        .select()
        .from(billingAccounts)
        .where(eq(billingAccounts.userId, userId))
        .limit(1);

      if (!account[0]) {
        return null;
      }

      // Get invoice
      const invoice = await db
        .select()
        .from(monthlyInvoices)
        .where(
          and(
            eq(monthlyInvoices.billingAccountId, account[0].id),
            eq(monthlyInvoices.month, input.month)
          )
        )
        .limit(1);

      return invoice[0] || null;
    }),
});
