/**
 * Leads Schema - Qualificação de leads
 * Armazena respostas do formulário de qualificação
 */

import {
  int,
  mysqlTable,
  varchar,
  text,
  timestamp,
  json,
  index,
  foreignKey,
} from "drizzle-orm/mysql-core";
import { users } from "./schema";

/**
 * Leads - Formulário de qualificação
 */
export const leads = mysqlTable(
  "leads",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("user_id"),

    // Informações básicas
    email: varchar("email", { length: 320 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    company: varchar("company", { length: 255 }),
    industry: varchar("industry", { length: 100 }),

    // Dores do negócio (respostas do formulário)
    painPoints: json("pain_points"), // Array de dores identificadas
    timeWasted: text("time_wasted"), // "Quanto tempo gasta com X?"
    moneyLost: text("money_lost"), // "Onde perde dinheiro?"
    employeeCount: varchar("employee_count", { length: 50 }), // "Quantos funcionários?"
    wantReduceHeadcount: varchar("want_reduce_headcount", { length: 10 }), // "Sim/Não"
    mainChallenge: text("main_challenge"), // "Qual é seu maior desafio?"

    // Qualificação
    score: int("score").default(0), // Score de qualificação (0-100)
    priority: varchar("priority", { length: 20 }).default("medium"), // low, medium, high, hot
    status: varchar("status", { length: 20 }).default("new"), // new, contacted, qualified, closed

    // Metadata
    source: varchar("source", { length: 50 }).default("qualify_form"), // Onde veio
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    emailIdx: index("leads_email_idx").on(table.email),
    userIdIdx: index("leads_user_id_idx").on(table.userId),
    priorityIdx: index("leads_priority_idx").on(table.priority),
    statusIdx: index("leads_status_idx").on(table.status),
    userIdFk: foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "leads_user_id_fk",
    }).onDelete("set null"),
  })
);

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;

/**
 * Lead Interactions - Histórico de interações com o lead
 */
export const leadInteractions = mysqlTable(
  "lead_interactions",
  {
    id: int("id").autoincrement().primaryKey(),
    leadId: int("lead_id").notNull(),

    // Tipo de interação
    type: varchar("type", { length: 50 }).notNull(), // 'chat', 'email', 'call', 'demo', etc
    description: text("description"),

    // Resultado
    outcome: varchar("outcome", { length: 50 }), // 'positive', 'neutral', 'negative', 'pending'
    notes: text("notes"),

    // Metadata
    duration: int("duration"), // em segundos
    metadata: json("metadata"), // dados adicionais

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    leadIdIdx: index("lead_interactions_lead_id_idx").on(table.leadId),
    typeIdx: index("lead_interactions_type_idx").on(table.type),
    leadIdFk: foreignKey({
      columns: [table.leadId],
      foreignColumns: [leads.id],
      name: "lead_interactions_lead_id_fk",
    }).onDelete("cascade"),
  })
);

export type LeadInteraction = typeof leadInteractions.$inferSelect;
export type InsertLeadInteraction = typeof leadInteractions.$inferInsert;
