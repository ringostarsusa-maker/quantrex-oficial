/**
 * Billing Schema - Pay-as-you-go system
 * Tracks API usage, calculates costs with 25% markup
 * MySQL compatible
 */

import {
  int,
  mysqlTable,
  varchar,
  timestamp,
  decimal,
  boolean,
  json,
  index,
  foreignKey,
  mysqlEnum,
} from "drizzle-orm/mysql-core";
import { users } from "./schema";

/**
 * Billing Accounts - Stripe integration
 */
export const billingAccounts = mysqlTable(
  "billing_accounts",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("user_id").notNull(),
    stripeCustomerId: varchar("stripe_customer_id", { length: 255 }).unique(),
    stripeSubscriptionId: varchar("stripe_subscription_id", { length: 255 }),
    trialEndsAt: timestamp("trial_ends_at"),
    trialActive: boolean("trial_active").default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("billing_accounts_user_id_idx").on(table.userId),
    stripeCustomerIdx: index("billing_accounts_stripe_customer_idx").on(
      table.stripeCustomerId
    ),
    userIdFk: foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "billing_accounts_user_id_fk",
    }).onDelete("cascade"),
  })
);

export type BillingAccount = typeof billingAccounts.$inferSelect;
export type InsertBillingAccount = typeof billingAccounts.$inferInsert;

/**
 * Usage Logs - Track every API call and connector usage
 */
export const usageLogs = mysqlTable(
  "usage_logs",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("user_id").notNull(),
    billingAccountId: int("billing_account_id"),

    // Service/Connector info
    service: varchar("service", { length: 100 }).notNull(), // 'claude', 'webhook', 'email', etc
    connector: varchar("connector", { length: 100 }), // specific connector name
    action: varchar("action", { length: 100 }), // 'chat', 'generate_image', 'send_email', etc

    // Cost calculation
    costBase: decimal("cost_base", { precision: 10, scale: 6 }).notNull(), // Real cost from API
    markupPercent: decimal("markup_percent", { precision: 5, scale: 2 }).default(
      "25.00"
    ), // 25% markup
    costFinal: decimal("cost_final", { precision: 10, scale: 6 }).notNull(), // Base + markup

    // Metadata
    metadata: json("metadata"), // Additional data (tokens, duration, etc)
    timestamp: timestamp("timestamp").defaultNow().notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("usage_logs_user_id_idx").on(table.userId),
    userTimestampIdx: index("usage_logs_user_timestamp_idx").on(
      table.userId,
      table.timestamp
    ),
    billingAccountIdIdx: index("usage_logs_billing_account_idx").on(
      table.billingAccountId
    ),
    serviceIdx: index("usage_logs_service_idx").on(table.service),
    userIdFk: foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "usage_logs_user_id_fk",
    }).onDelete("cascade"),
    billingAccountIdFk: foreignKey({
      columns: [table.billingAccountId],
      foreignColumns: [billingAccounts.id],
      name: "usage_logs_billing_account_id_fk",
    }).onDelete("set null"),
  })
);

export type UsageLog = typeof usageLogs.$inferSelect;
export type InsertUsageLog = typeof usageLogs.$inferInsert;

/**
 * Billing Meters - Stripe metering events
 */
export const billingMeters = mysqlTable(
  "billing_meters",
  {
    id: int("id").autoincrement().primaryKey(),
    billingAccountId: int("billing_account_id").notNull(),
    usageLogId: int("usage_log_id"),

    // Stripe metering
    stripeEventId: varchar("stripe_event_id", { length: 255 }).unique(),
    eventName: varchar("event_name", { length: 100 }).notNull(), // 'api_call'
    value: decimal("value", { precision: 10, scale: 6 }).notNull(), // Amount in cents

    // Status
    synced: boolean("synced").default(false),
    syncedAt: timestamp("synced_at"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    billingAccountIdIdx: index("billing_meters_billing_account_idx").on(
      table.billingAccountId
    ),
    syncedIdx: index("billing_meters_synced_idx").on(table.synced),
    billingAccountIdFk: foreignKey({
      columns: [table.billingAccountId],
      foreignColumns: [billingAccounts.id],
      name: "billing_meters_billing_account_id_fk",
    }).onDelete("cascade"),
    usageLogIdFk: foreignKey({
      columns: [table.usageLogId],
      foreignColumns: [usageLogs.id],
      name: "billing_meters_usage_log_id_fk",
    }).onDelete("set null"),
  })
);

export type BillingMeter = typeof billingMeters.$inferSelect;
export type InsertBillingMeter = typeof billingMeters.$inferInsert;

/**
 * Monthly Invoices - Summary of charges
 */
export const monthlyInvoices = mysqlTable(
  "monthly_invoices",
  {
    id: int("id").autoincrement().primaryKey(),
    billingAccountId: int("billing_account_id").notNull(),

    // Invoice period
    month: varchar("month", { length: 7 }).notNull(), // 'YYYY-MM'

    // Totals
    costBase: decimal("cost_base", { precision: 12, scale: 6 }).default("0"),
    costMarkup: decimal("cost_markup", { precision: 12, scale: 6 }).default("0"),
    costTotal: decimal("cost_total", { precision: 12, scale: 6 }).default("0"),

    // Stripe
    stripeInvoiceId: varchar("stripe_invoice_id", { length: 255 }),
    status: mysqlEnum("status", ["draft", "sent", "paid", "failed"]).default(
      "draft"
    ),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    billingAccountIdIdx: index("monthly_invoices_billing_account_idx").on(
      table.billingAccountId
    ),
    monthIdx: index("monthly_invoices_month_idx").on(table.month),
    billingAccountIdFk: foreignKey({
      columns: [table.billingAccountId],
      foreignColumns: [billingAccounts.id],
      name: "monthly_invoices_billing_account_id_fk",
    }).onDelete("cascade"),
  })
);

export type MonthlyInvoice = typeof monthlyInvoices.$inferSelect;
export type InsertMonthlyInvoice = typeof monthlyInvoices.$inferInsert;

/**
 * Service Pricing - Cost per unit for each service
 */
export const servicePricing = mysqlTable(
  "service_pricing",
  {
    id: int("id").autoincrement().primaryKey(),

    service: varchar("service", { length: 100 }).notNull().unique(), // 'claude', 'webhook', etc
    displayName: varchar("display_name", { length: 255 }).notNull(),

    // Pricing model
    costPerUnit: decimal("cost_per_unit", { precision: 10, scale: 8 }).notNull(), // Cost per API call
    unit: varchar("unit", { length: 50 }).default("call"), // 'call', 'token', 'minute', etc

    // Markup
    markupPercent: decimal("markup_percent", { precision: 5, scale: 2 }).default(
      "25.00"
    ),

    active: boolean("active").default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    serviceIdx: index("service_pricing_service_idx").on(table.service),
  })
);

export type ServicePricing = typeof servicePricing.$inferSelect;
export type InsertServicePricing = typeof servicePricing.$inferInsert;
