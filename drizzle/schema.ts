import { 
  int, 
  mysqlEnum, 
  mysqlTable, 
  text, 
  timestamp, 
  varchar,
  boolean,
  decimal,
  json,
  date
} from "drizzle-orm/mysql-core";

// ============================================
// USER TABLE (Core auth - from template)
// ============================================
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  avatarUrl: text("avatarUrl"),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============================================
// COMPANY TABLE (Conta/Empresa)
// ============================================
export const companies = mysqlTable("companies", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  industry: varchar("industry", { length: 100 }),
  website: varchar("website", { length: 500 }),
  logoUrl: text("logoUrl"),
  plan: mysqlEnum("plan", ["free", "starter", "pro", "enterprise"]).default("free").notNull(),
  ownerId: int("ownerId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Company = typeof companies.$inferSelect;
export type InsertCompany = typeof companies.$inferInsert;

// ============================================
// COMPANY MEMBERS TABLE
// ============================================
export const companyMembers = mysqlTable("company_members", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  userId: int("userId").notNull(),
  role: mysqlEnum("memberRole", ["owner", "admin", "member", "viewer"]).default("member").notNull(),
  invitedAt: timestamp("invitedAt").defaultNow().notNull(),
  joinedAt: timestamp("joinedAt"),
});

export type CompanyMember = typeof companyMembers.$inferSelect;
export type InsertCompanyMember = typeof companyMembers.$inferInsert;

// ============================================
// INTEGRATIONS TABLE
// ============================================
export const integrations = mysqlTable("integrations", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  type: mysqlEnum("integrationType", [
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
  ]).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  status: mysqlEnum("integrationStatus", ["active", "inactive", "error", "pending"]).default("pending").notNull(),
  credentials: json("credentials"), // Encrypted credentials
  config: json("config"), // Integration-specific config
  lastSyncAt: timestamp("lastSyncAt"),
  syncFrequency: mysqlEnum("syncFrequency", ["realtime", "hourly", "daily", "weekly"]).default("daily").notNull(),
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Integration = typeof integrations.$inferSelect;
export type InsertIntegration = typeof integrations.$inferInsert;

// ============================================
// DATA SOURCES TABLE
// ============================================
export const dataSources = mysqlTable("data_sources", {
  id: int("id").autoincrement().primaryKey(),
  integrationId: int("integrationId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  sourceType: varchar("sourceType", { length: 100 }).notNull(), // e.g., 'ga4_property', 'ad_account'
  sourceId: varchar("sourceId", { length: 255 }).notNull(), // External ID
  config: json("config"),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DataSource = typeof dataSources.$inferSelect;
export type InsertDataSource = typeof dataSources.$inferInsert;

// ============================================
// METRICS TABLE
// ============================================
export const metrics = mysqlTable("metrics", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  dataSourceId: int("dataSourceId"),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull(),
  description: text("description"),
  category: mysqlEnum("metricCategory", [
    "acquisition",
    "engagement", 
    "conversion",
    "revenue",
    "retention",
    "cost",
    "custom"
  ]).notNull(),
  type: mysqlEnum("metricType", [
    "count",
    "currency",
    "percentage",
    "ratio",
    "duration",
    "score"
  ]).notNull(),
  formula: text("formula"), // For calculated metrics
  unit: varchar("unit", { length: 50 }),
  isCustom: boolean("isCustom").default(false).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  displayOrder: int("displayOrder").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Metric = typeof metrics.$inferSelect;
export type InsertMetric = typeof metrics.$inferInsert;

// ============================================
// METRIC DATA TABLE (Time-series data)
// ============================================
export const metricData = mysqlTable("metric_data", {
  id: int("id").autoincrement().primaryKey(),
  metricId: int("metricId").notNull(),
  value: decimal("value", { precision: 18, scale: 4 }).notNull(),
  previousValue: decimal("previousValue", { precision: 18, scale: 4 }),
  target: decimal("target", { precision: 18, scale: 4 }),
  date: date("date").notNull(),
  periodType: mysqlEnum("periodType", ["daily", "weekly", "monthly"]).default("daily").notNull(),
  dimensions: json("dimensions"), // e.g., { channel: 'organic', device: 'mobile' }
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type MetricData = typeof metricData.$inferSelect;
export type InsertMetricData = typeof metricData.$inferInsert;

// ============================================
// DASHBOARDS TABLE
// ============================================
export const dashboards = mysqlTable("dashboards", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  type: mysqlEnum("dashboardType", ["overview", "marketing", "sales", "funnel", "custom"]).default("custom").notNull(),
  layout: json("layout"), // Grid layout configuration
  isDefault: boolean("isDefault").default(false).notNull(),
  isPublic: boolean("isPublic").default(false).notNull(),
  createdById: int("createdById").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Dashboard = typeof dashboards.$inferSelect;
export type InsertDashboard = typeof dashboards.$inferInsert;

// ============================================
// DASHBOARD WIDGETS TABLE
// ============================================
export const dashboardWidgets = mysqlTable("dashboard_widgets", {
  id: int("id").autoincrement().primaryKey(),
  dashboardId: int("dashboardId").notNull(),
  metricId: int("metricId"),
  type: mysqlEnum("widgetType", [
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
  ]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  config: json("config"), // Widget-specific settings
  position: json("position").notNull(), // { x, y, w, h }
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DashboardWidget = typeof dashboardWidgets.$inferSelect;
export type InsertDashboardWidget = typeof dashboardWidgets.$inferInsert;

// ============================================
// INSIGHTS TABLE
// ============================================
export const insights = mysqlTable("insights", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  type: mysqlEnum("insightType", [
    "anomaly",
    "trend",
    "recommendation",
    "alert",
    "opportunity",
    "warning"
  ]).notNull(),
  severity: mysqlEnum("insightSeverity", ["info", "low", "medium", "high", "critical"]).default("info").notNull(),
  category: varchar("category", { length: 100 }),
  title: varchar("title", { length: 500 }).notNull(),
  description: text("description").notNull(),
  metrics: json("metrics"), // Related metric IDs
  actionItems: json("actionItems"), // Suggested actions
  impact: varchar("impact", { length: 255 }), // Estimated impact
  confidence: decimal("confidence", { precision: 5, scale: 2 }), // AI confidence score
  isRead: boolean("isRead").default(false).notNull(),
  isDismissed: boolean("isDismissed").default(false).notNull(),
  generatedAt: timestamp("generatedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"),
});

export type Insight = typeof insights.$inferSelect;
export type InsertInsight = typeof insights.$inferInsert;

// ============================================
// REPORTS TABLE
// ============================================
export const reports = mysqlTable("reports", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  type: mysqlEnum("reportType", [
    "weekly_summary",
    "monthly_review",
    "quarterly_analysis",
    "custom"
  ]).default("custom").notNull(),
  config: json("config"), // Report configuration
  schedule: varchar("schedule", { length: 100 }), // Cron expression
  recipients: json("recipients"), // Email addresses
  lastGeneratedAt: timestamp("lastGeneratedAt"),
  lastGeneratedUrl: text("lastGeneratedUrl"), // S3 URL of last report
  isActive: boolean("isActive").default(true).notNull(),
  createdById: int("createdById").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Report = typeof reports.$inferSelect;
export type InsertReport = typeof reports.$inferInsert;

// ============================================
// GOALS TABLE (OKRs / Targets)
// ============================================
export const goals = mysqlTable("goals", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  metricId: int("metricId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  targetValue: decimal("targetValue", { precision: 18, scale: 4 }).notNull(),
  currentValue: decimal("currentValue", { precision: 18, scale: 4 }),
  startDate: date("startDate").notNull(),
  endDate: date("endDate").notNull(),
  status: mysqlEnum("goalStatus", ["on_track", "at_risk", "behind", "achieved", "missed"]).default("on_track").notNull(),
  createdById: int("createdById").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Goal = typeof goals.$inferSelect;
export type InsertGoal = typeof goals.$inferInsert;

// ============================================
// ACTIVITY LOG TABLE (Audit trail)
// ============================================
export const activityLogs = mysqlTable("activity_logs", {
  id: int("id").autoincrement().primaryKey(),
  companyId: int("companyId").notNull(),
  userId: int("userId"),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 100 }).notNull(),
  entityId: int("entityId"),
  details: json("details"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: text("userAgent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ActivityLog = typeof activityLogs.$inferSelect;
export type InsertActivityLog = typeof activityLogs.$inferInsert;


// ============================================
// ACHIEVEMENTS SCHEMA IMPORTS
// ============================================
export {
  firstLogins,
  userAchievements,
  achievementStats,
  userLeaderboard,
  type FirstLogin,
  type InsertFirstLogin,
  type UserAchievement,
  type InsertUserAchievement,
  type AchievementStats,
  type InsertAchievementStats,
  type UserLeaderboard,
  type InsertUserLeaderboard,
} from './schema-achievements';
