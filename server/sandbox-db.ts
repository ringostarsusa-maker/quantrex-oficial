import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { pgTable, serial, text, timestamp, integer, varchar, decimal } from "drizzle-orm/pg-core";
import { eq, desc } from "drizzle-orm";
import { sql } from "drizzle-orm";

export const sandboxLeads = pgTable("sandbox_leads", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  company: varchar("company", { length: 255 }),
  position: varchar("position", { length: 255 }),
  segment: varchar("segment", { length: 50 }).default("smb"),
  stage: varchar("stage", { length: 50 }).default("prospecting"),
  value: decimal("value", { precision: 18, scale: 2 }).default("0"),
  score: integer("score").default(50),
  priority: varchar("priority", { length: 20 }).default("medium"),
  source: varchar("source", { length: 100 }),
  notes: text("notes"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const sandboxActivities = pgTable("sandbox_activities", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  leadId: integer("lead_id"),
  type: varchar("type", { length: 50 }).notNull(),
  description: text("description").notNull(),
  metadata: text("metadata"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

export const sandboxDeals = pgTable("sandbox_deals", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 100 }).notNull(),
  leadId: integer("lead_id"),
  title: varchar("title", { length: 255 }).notNull(),
  value: decimal("value", { precision: 18, scale: 2 }).default("0"),
  stage: varchar("stage", { length: 50 }).default("discovery"),
  probability: integer("probability").default(20),
  expectedCloseDate: timestamp("expected_close_date"),
  notes: text("notes"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
});

let sandboxDb: ReturnType<typeof drizzle> | null = null;
let pgClient: ReturnType<typeof postgres> | null = null;

export async function getSandboxDb() {
  if (!sandboxDb && process.env.DATABASE_URL) {
    try {
      pgClient = postgres(process.env.DATABASE_URL);
      sandboxDb = drizzle(pgClient);
    } catch (error) {
      console.error("[SandboxDB] Failed to connect:", error);
      sandboxDb = null;
    }
  }
  return sandboxDb;
}

export async function initSandboxTables() {
  const db = await getSandboxDb();
  if (!db || !pgClient) return false;

  try {
    await pgClient`
      CREATE TABLE IF NOT EXISTS sandbox_leads (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(100) NOT NULL,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(320),
        phone VARCHAR(50),
        company VARCHAR(255),
        position VARCHAR(255),
        segment VARCHAR(50) DEFAULT 'smb',
        stage VARCHAR(50) DEFAULT 'prospecting',
        value DECIMAL(18, 2) DEFAULT 0,
        score INTEGER DEFAULT 50,
        priority VARCHAR(20) DEFAULT 'medium',
        source VARCHAR(100),
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      )
    `;

    await pgClient`
      CREATE TABLE IF NOT EXISTS sandbox_activities (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(100) NOT NULL,
        lead_id INTEGER,
        type VARCHAR(50) NOT NULL,
        description TEXT NOT NULL,
        metadata TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      )
    `;

    await pgClient`
      CREATE TABLE IF NOT EXISTS sandbox_deals (
        id SERIAL PRIMARY KEY,
        session_id VARCHAR(100) NOT NULL,
        lead_id INTEGER,
        title VARCHAR(255) NOT NULL,
        value DECIMAL(18, 2) DEFAULT 0,
        stage VARCHAR(50) DEFAULT 'discovery',
        probability INTEGER DEFAULT 20,
        expected_close_date TIMESTAMP,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
      )
    `;

    await pgClient`CREATE INDEX IF NOT EXISTS idx_sandbox_leads_session ON sandbox_leads(session_id)`;
    await pgClient`CREATE INDEX IF NOT EXISTS idx_sandbox_activities_session ON sandbox_activities(session_id)`;
    await pgClient`CREATE INDEX IF NOT EXISTS idx_sandbox_deals_session ON sandbox_deals(session_id)`;

    console.log("[SandboxDB] Tables initialized successfully");
    return true;
  } catch (error) {
    console.error("[SandboxDB] Failed to initialize tables:", error);
    return false;
  }
}

export type SandboxLead = typeof sandboxLeads.$inferSelect;
export type InsertSandboxLead = typeof sandboxLeads.$inferInsert;
export type SandboxActivity = typeof sandboxActivities.$inferSelect;
export type InsertSandboxActivity = typeof sandboxActivities.$inferInsert;
export type SandboxDeal = typeof sandboxDeals.$inferSelect;
export type InsertSandboxDeal = typeof sandboxDeals.$inferInsert;

export { eq, desc };
