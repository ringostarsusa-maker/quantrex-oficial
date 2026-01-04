import { eq, and, desc, asc, sql, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users,
  companies,
  companyMembers,
  integrations,
  dataSources,
  metrics,
  metricData,
  dashboards,
  dashboardWidgets,
  insights,
  reports,
  goals,
  activityLogs,
  InsertCompany,
  InsertCompanyMember,
  InsertIntegration,
  InsertDataSource,
  InsertMetric,
  InsertMetricData,
  InsertDashboard,
  InsertDashboardWidget,
  InsertInsight,
  InsertReport,
  InsertGoal,
  InsertActivityLog
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      _db = null;
    }
  }
  return _db;
}

// ============================================
// USER QUERIES
// ============================================
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "avatarUrl"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============================================
// COMPANY QUERIES
// ============================================
export async function createCompany(company: InsertCompany) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(companies).values(company);
  const insertId = result[0].insertId;
  
  // Also create owner membership
  await db.insert(companyMembers).values({
    companyId: insertId,
    userId: company.ownerId,
    role: "owner",
    joinedAt: new Date(),
  });

  return { id: insertId, ...company };
}

export async function getCompanyById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(companies).where(eq(companies.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCompanyBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(companies).where(eq(companies.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserCompanies(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const memberships = await db
    .select({
      company: companies,
      memberRole: companyMembers.role,
    })
    .from(companyMembers)
    .innerJoin(companies, eq(companyMembers.companyId, companies.id))
    .where(eq(companyMembers.userId, userId))
    .orderBy(desc(companies.createdAt));

  return memberships;
}

export async function updateCompany(id: number, data: Partial<InsertCompany>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(companies).set(data).where(eq(companies.id, id));
  return getCompanyById(id);
}

export async function deleteCompany(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(companies).where(eq(companies.id, id));
}

// ============================================
// INTEGRATION QUERIES
// ============================================
export async function createIntegration(integration: InsertIntegration) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(integrations).values(integration);
  return { id: result[0].insertId, ...integration };
}

export async function getIntegrationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(integrations).where(eq(integrations.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCompanyIntegrations(companyId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(integrations)
    .where(eq(integrations.companyId, companyId))
    .orderBy(desc(integrations.createdAt));
}

export async function updateIntegration(id: number, data: Partial<InsertIntegration>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(integrations).set(data).where(eq(integrations.id, id));
  return getIntegrationById(id);
}

export async function deleteIntegration(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(integrations).where(eq(integrations.id, id));
}

// ============================================
// METRIC QUERIES
// ============================================
export async function createMetric(metric: InsertMetric) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(metrics).values(metric);
  return { id: result[0].insertId, ...metric };
}

export async function getMetricById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(metrics).where(eq(metrics.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCompanyMetrics(companyId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(metrics)
    .where(and(eq(metrics.companyId, companyId), eq(metrics.isActive, true)))
    .orderBy(asc(metrics.displayOrder), asc(metrics.name));
}

export async function getMetricData(metricId: number, startDate: string, endDate: string) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(metricData)
    .where(
      and(
        eq(metricData.metricId, metricId),
        gte(metricData.date, new Date(startDate)),
        lte(metricData.date, new Date(endDate))
      )
    )
    .orderBy(asc(metricData.date));
}

export async function insertMetricData(data: InsertMetricData) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(metricData).values(data);
  return { id: result[0].insertId, ...data };
}

// ============================================
// DASHBOARD QUERIES
// ============================================
export async function createDashboard(dashboard: InsertDashboard) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(dashboards).values(dashboard);
  return { id: result[0].insertId, ...dashboard };
}

export async function getDashboardById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(dashboards).where(eq(dashboards.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCompanyDashboards(companyId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(dashboards)
    .where(eq(dashboards.companyId, companyId))
    .orderBy(desc(dashboards.isDefault), desc(dashboards.createdAt));
}

export async function getDashboardWidgets(dashboardId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(dashboardWidgets)
    .where(eq(dashboardWidgets.dashboardId, dashboardId))
    .orderBy(asc(dashboardWidgets.id));
}

export async function createWidget(widget: InsertDashboardWidget) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(dashboardWidgets).values(widget);
  return { id: result[0].insertId, ...widget };
}

export async function updateWidget(id: number, data: Partial<InsertDashboardWidget>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(dashboardWidgets).set(data).where(eq(dashboardWidgets.id, id));
}

export async function deleteWidget(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(dashboardWidgets).where(eq(dashboardWidgets.id, id));
}

// ============================================
// INSIGHT QUERIES
// ============================================
export async function createInsight(insight: InsertInsight) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(insights).values(insight);
  return { id: result[0].insertId, ...insight };
}

export async function getCompanyInsights(companyId: number, limit = 20) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(insights)
    .where(and(eq(insights.companyId, companyId), eq(insights.isDismissed, false)))
    .orderBy(desc(insights.generatedAt))
    .limit(limit);
}

export async function markInsightAsRead(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(insights).set({ isRead: true }).where(eq(insights.id, id));
}

export async function dismissInsight(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(insights).set({ isDismissed: true }).where(eq(insights.id, id));
}

// ============================================
// REPORT QUERIES
// ============================================
export async function createReport(report: InsertReport) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(reports).values(report);
  return { id: result[0].insertId, ...report };
}

export async function getCompanyReports(companyId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(reports)
    .where(eq(reports.companyId, companyId))
    .orderBy(desc(reports.createdAt));
}

export async function updateReport(id: number, data: Partial<InsertReport>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(reports).set(data).where(eq(reports.id, id));
}

// ============================================
// GOAL QUERIES
// ============================================
export async function createGoal(goal: InsertGoal) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(goals).values(goal);
  return { id: result[0].insertId, ...goal };
}

export async function getCompanyGoals(companyId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(goals)
    .where(eq(goals.companyId, companyId))
    .orderBy(desc(goals.endDate));
}

// ============================================
// ACTIVITY LOG QUERIES
// ============================================
export async function logActivity(log: InsertActivityLog) {
  const db = await getDb();
  if (!db) return;

  await db.insert(activityLogs).values(log);
}

export async function getCompanyActivityLogs(companyId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(activityLogs)
    .where(eq(activityLogs.companyId, companyId))
    .orderBy(desc(activityLogs.createdAt))
    .limit(limit);
}

// ============================================
// DASHBOARD STATS (Aggregated queries)
// ============================================
export async function getCompanyStats(companyId: number) {
  const db = await getDb();
  if (!db) return null;

  const [integrationCount] = await db
    .select({ count: sql<number>`count(*)` })
    .from(integrations)
    .where(eq(integrations.companyId, companyId));

  const [activeIntegrations] = await db
    .select({ count: sql<number>`count(*)` })
    .from(integrations)
    .where(and(eq(integrations.companyId, companyId), eq(integrations.status, "active")));

  const [metricCount] = await db
    .select({ count: sql<number>`count(*)` })
    .from(metrics)
    .where(eq(metrics.companyId, companyId));

  const [insightCount] = await db
    .select({ count: sql<number>`count(*)` })
    .from(insights)
    .where(and(eq(insights.companyId, companyId), eq(insights.isRead, false)));

  return {
    totalIntegrations: integrationCount?.count ?? 0,
    activeIntegrations: activeIntegrations?.count ?? 0,
    totalMetrics: metricCount?.count ?? 0,
    unreadInsights: insightCount?.count ?? 0,
  };
}
