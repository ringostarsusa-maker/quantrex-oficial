import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as db from "./db";
import { leadsRouter } from "./routers/leads";
import { sentimentRouter } from "./routers/sentiment";
import { billingRouter } from "./routers/billing";
import { automationRouter } from "./routers/automation";
import { chatRouter } from "./routers/chat";
import { stripeCheckoutRouter } from "./routers/stripe-checkout";
import { elevenLabsRouter } from "./routers/elevenlabs";
import { emailFollowupRouter } from "./routers/email-followup";
import { chatWithLimitsRouter } from "./routers/chat-with-limits";

// ============================================
// VALIDATION SCHEMAS
// ============================================
const createCompanySchema = z.object({
  name: z.string().min(2).max(255),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/),
  industry: z.string().max(100).optional(),
  website: z.string().url().optional(),
});

const updateCompanySchema = createCompanySchema.partial();

const createIntegrationSchema = z.object({
  companyId: z.number(),
  type: z.enum([
    "google_analytics",
    "meta_ads",
    "google_ads",
    "hubspot",
    "salesforce",
    "linkedin_ads",
    "tiktok_ads",
    "shopify",
    "stripe",
    "custom"
  ]),
  name: z.string().min(2).max(255),
  syncFrequency: z.enum(["realtime", "hourly", "daily", "weekly"]).default("daily"),
  config: z.record(z.string(), z.any()).optional(),
});

const createMetricSchema = z.object({
  companyId: z.number(),
  name: z.string().min(2).max(255),
  slug: z.string().min(2).max(100),
  description: z.string().optional(),
  category: z.enum(["acquisition", "engagement", "conversion", "revenue", "retention", "cost", "custom"]),
  type: z.enum(["count", "currency", "percentage", "ratio", "duration", "score"]),
  unit: z.string().max(50).optional(),
  formula: z.string().optional(),
});

const createDashboardSchema = z.object({
  companyId: z.number(),
  name: z.string().min(2).max(255),
  description: z.string().optional(),
  type: z.enum(["overview", "marketing", "sales", "funnel", "custom"]).default("custom"),
});

const createWidgetSchema = z.object({
  dashboardId: z.number(),
  metricId: z.number().optional(),
  type: z.enum([
    "kpi_card",
    "line_chart",
    "bar_chart",
    "area_chart",
    "pie_chart",
    "donut_chart",
    "table",
    "funnel",
    "scorecard",
    "gauge",
    "heatmap",
    "text"
  ]),
  title: z.string().min(1).max(255),
  config: z.record(z.string(), z.any()).optional(),
  position: z.object({
    x: z.number(),
    y: z.number(),
    w: z.number(),
    h: z.number(),
  }),
});

// ============================================
// COMPANY ROUTER
// ============================================
const companyRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return db.getUserCompanies(ctx.user.id);
  }),

  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const company = await db.getCompanyById(input.id);
      if (!company) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Company not found" });
      }
      return company;
    }),

  getBySlug: protectedProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const company = await db.getCompanyBySlug(input.slug);
      if (!company) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Company not found" });
      }
      return company;
    }),

  create: protectedProcedure
    .input(createCompanySchema)
    .mutation(async ({ ctx, input }) => {
      // Check if slug is already taken
      const existing = await db.getCompanyBySlug(input.slug);
      if (existing) {
        throw new TRPCError({ code: "CONFLICT", message: "Company slug already exists" });
      }

      return db.createCompany({
        ...input,
        ownerId: ctx.user.id,
      });
    }),

  update: protectedProcedure
    .input(z.object({ id: z.number(), data: updateCompanySchema }))
    .mutation(async ({ input }) => {
      return db.updateCompany(input.id, input.data);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteCompany(input.id);
      return { success: true };
    }),

  stats: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return db.getCompanyStats(input.companyId);
    }),
});

// ============================================
// INTEGRATION ROUTER
// ============================================
const integrationRouter = router({
  list: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return db.getCompanyIntegrations(input.companyId);
    }),

  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const integration = await db.getIntegrationById(input.id);
      if (!integration) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Integration not found" });
      }
      return integration;
    }),

  create: protectedProcedure
    .input(createIntegrationSchema)
    .mutation(async ({ input }) => {
      return db.createIntegration({
        ...input,
        status: "pending",
      });
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        name: z.string().optional(),
        status: z.enum(["active", "inactive", "error", "pending"]).optional(),
        syncFrequency: z.enum(["realtime", "hourly", "daily", "weekly"]).optional(),
        config: z.record(z.string(), z.any()).optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      return db.updateIntegration(input.id, input.data);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteIntegration(input.id);
      return { success: true };
    }),

  sync: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      // Trigger manual sync (placeholder - would connect to actual integration service)
      await db.updateIntegration(input.id, { lastSyncAt: new Date() });
      return { success: true, message: "Sync triggered" };
    }),
});

// ============================================
// METRIC ROUTER
// ============================================
const metricRouter = router({
  list: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return db.getCompanyMetrics(input.companyId);
    }),

  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const metric = await db.getMetricById(input.id);
      if (!metric) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Metric not found" });
      }
      return metric;
    }),

  getData: protectedProcedure
    .input(z.object({
      metricId: z.number(),
      startDate: z.string(),
      endDate: z.string(),
    }))
    .query(async ({ input }) => {
      return db.getMetricData(input.metricId, input.startDate, input.endDate);
    }),

  create: protectedProcedure
    .input(createMetricSchema)
    .mutation(async ({ input }) => {
      return db.createMetric({
        ...input,
        isCustom: true,
        isActive: true,
        displayOrder: 0,
      });
    }),
});

// ============================================
// DASHBOARD ROUTER
// ============================================
const dashboardRouter = router({
  list: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return db.getCompanyDashboards(input.companyId);
    }),

  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const dashboard = await db.getDashboardById(input.id);
      if (!dashboard) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Dashboard not found" });
      }
      const widgets = await db.getDashboardWidgets(input.id);
      return { ...dashboard, widgets };
    }),

  create: protectedProcedure
    .input(createDashboardSchema)
    .mutation(async ({ ctx, input }) => {
      return db.createDashboard({
        ...input,
        createdById: ctx.user.id,
        isDefault: false,
        isPublic: false,
      });
    }),

  addWidget: protectedProcedure
    .input(createWidgetSchema)
    .mutation(async ({ input }) => {
      return db.createWidget(input);
    }),

  updateWidget: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        title: z.string().optional(),
        config: z.record(z.string(), z.any()).optional(),
        position: z.object({
          x: z.number(),
          y: z.number(),
          w: z.number(),
          h: z.number(),
        }).optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      await db.updateWidget(input.id, input.data);
      return { success: true };
    }),

  deleteWidget: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.deleteWidget(input.id);
      return { success: true };
    }),
});

// ============================================
// INSIGHT ROUTER
// ============================================
const insightRouter = router({
  list: protectedProcedure
    .input(z.object({ companyId: z.number(), limit: z.number().default(20) }))
    .query(async ({ input }) => {
      return db.getCompanyInsights(input.companyId, input.limit);
    }),

  markAsRead: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.markInsightAsRead(input.id);
      return { success: true };
    }),

  dismiss: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.dismissInsight(input.id);
      return { success: true };
    }),

  generate: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .mutation(async ({ input }) => {
      // Placeholder for AI insight generation
      // Would use LLM to analyze metrics and generate insights
      const insight = await db.createInsight({
        companyId: input.companyId,
        type: "recommendation",
        severity: "info",
        category: "growth",
        title: "Oportunidade de crescimento identificada",
        description: "Baseado na análise dos seus dados, identificamos uma oportunidade de aumentar a conversão em 15% otimizando o funil de vendas.",
        actionItems: [
          "Revisar landing pages de maior tráfego",
          "Implementar A/B testing no checkout",
          "Otimizar formulários de captura"
        ],
        impact: "+15% conversão estimada",
        confidence: "0.85",
      });
      return insight;
    }),
});

// ============================================
// REPORT ROUTER
// ============================================
const reportRouter = router({
  list: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return db.getCompanyReports(input.companyId);
    }),

  create: protectedProcedure
    .input(z.object({
      companyId: z.number(),
      name: z.string().min(2).max(255),
      description: z.string().optional(),
      type: z.enum(["weekly_summary", "monthly_review", "quarterly_analysis", "custom"]).default("custom"),
      schedule: z.string().optional(),
      recipients: z.array(z.string().email()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return db.createReport({
        ...input,
        createdById: ctx.user.id,
        isActive: true,
      });
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      data: z.object({
        name: z.string().optional(),
        description: z.string().optional(),
        schedule: z.string().optional(),
        recipients: z.array(z.string().email()).optional(),
        isActive: z.boolean().optional(),
      }),
    }))
    .mutation(async ({ input }) => {
      await db.updateReport(input.id, input.data);
      return { success: true };
    }),
});

// ============================================
// GOAL ROUTER
// ============================================
const goalRouter = router({
  list: protectedProcedure
    .input(z.object({ companyId: z.number() }))
    .query(async ({ input }) => {
      return db.getCompanyGoals(input.companyId);
    }),

  create: protectedProcedure
    .input(z.object({
      companyId: z.number(),
      metricId: z.number(),
      name: z.string().min(2).max(255),
      targetValue: z.string(),
      startDate: z.string(),
      endDate: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      return db.createGoal({
        companyId: input.companyId,
        metricId: input.metricId,
        name: input.name,
        targetValue: input.targetValue,
        startDate: new Date(input.startDate),
        endDate: new Date(input.endDate),
        createdById: ctx.user.id,
        status: "on_track",
      });
    }),
});

// ============================================
// MAIN APP ROUTER
// ============================================
export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(async (opts) => {
      const user = opts.ctx.user;
      // Retornar usuário autenticado
      return user;
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  company: companyRouter,
  integration: integrationRouter,
  metric: metricRouter,
  dashboard: dashboardRouter,
  insight: insightRouter,
  report: reportRouter,
  goal: goalRouter,
  leads: leadsRouter,
  sentiment: sentimentRouter,
  billing: billingRouter,
  automation: automationRouter,
  chat: chatRouter,
  stripeCheckout: stripeCheckoutRouter,
  elevenlabs: elevenLabsRouter,
  emailFollowup: emailFollowupRouter,
  chatWithLimits: chatWithLimitsRouter,
});

export type AppRouter = typeof appRouter;
