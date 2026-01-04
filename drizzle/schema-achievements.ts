/**
 * Schema para Achievements e First Login Tracking
 */

import {
  int,
  mysqlTable,
  varchar,
  timestamp,
  boolean,
  text,
} from "drizzle-orm/mysql-core";

// ============================================
// FIRST LOGIN TABLE - Rastrear envio de email
// ============================================
export const firstLogins = mysqlTable("first_logins", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  emailSent: boolean("emailSent").default(false).notNull(),
  emailSentAt: timestamp("emailSentAt"),
  firstChatEmailSent: boolean("firstChatEmailSent").default(false).notNull(),
  firstChatEmailSentAt: timestamp("firstChatEmailSentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FirstLogin = typeof firstLogins.$inferSelect;
export type InsertFirstLogin = typeof firstLogins.$inferInsert;

// ============================================
// USER ACHIEVEMENTS TABLE - Rastrear achievements desbloqueados
// ============================================
export const userAchievements = mysqlTable("user_achievements", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  achievementId: varchar("achievementId", { length: 100 }).notNull(), // 'first-chat', 'first-lead', etc
  achievementName: varchar("achievementName", { length: 255 }).notNull(),
  achievementDescription: text("achievementDescription"),
  unlockedAt: timestamp("unlockedAt").defaultNow().notNull(),
  notificationSent: boolean("notificationSent").default(false).notNull(),
  notificationSentAt: timestamp("notificationSentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserAchievement = typeof userAchievements.$inferSelect;
export type InsertUserAchievement = typeof userAchievements.$inferInsert;

// ============================================
// ACHIEVEMENT STATS TABLE - Estatísticas de achievements
// ============================================
export const achievementStats = mysqlTable("achievement_stats", {
  id: int("id").autoincrement().primaryKey(),
  achievementId: varchar("achievementId", { length: 100 }).notNull().unique(),
  achievementName: varchar("achievementName", { length: 255 }).notNull(),
  totalUnlocked: int("totalUnlocked").default(0).notNull(),
  percentageUnlocked: int("percentageUnlocked").default(0).notNull(), // 0-100
  lastUpdatedAt: timestamp("lastUpdatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AchievementStats = typeof achievementStats.$inferSelect;
export type InsertAchievementStats = typeof achievementStats.$inferInsert;

// ============================================
// USER LEADERBOARD TABLE - Cache de leaderboard
// ============================================
export const userLeaderboard = mysqlTable("user_leaderboard", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  userName: varchar("userName", { length: 255 }),
  userEmail: varchar("userEmail", { length: 320 }),
  totalAchievements: int("totalAchievements").default(0).notNull(),
  totalLeads: int("totalLeads").default(0).notNull(),
  totalConversions: int("totalConversions").default(0).notNull(),
  rank: int("rank").default(0).notNull(),
  lastUpdatedAt: timestamp("lastUpdatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserLeaderboard = typeof userLeaderboard.$inferSelect;
export type InsertUserLeaderboard = typeof userLeaderboard.$inferInsert;
