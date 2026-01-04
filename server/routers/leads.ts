/**
 * Leads Router - Qualificação de leads
 * Gerencia formulário de qualificação e respostas
 */

import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { getDb } from "../db";
import { leads, leadInteractions } from "../../drizzle/schema-leads";
import { eq, desc, or } from "drizzle-orm";

// Calcular score de qualificação baseado em respostas
function calculateLeadScore(data: any): number {
  let score = 0;

  // Score baseado em dores identificadas
  if (data.painPoints && Array.isArray(data.painPoints)) {
    score += data.painPoints.length * 15; // +15 por dor identificada
  }

  // Score baseado em tempo perdido
  if (data.timeWasted && data.timeWasted.length > 20) {
    score += 20;
  }

  // Score baseado em dinheiro perdido
  if (data.moneyLost && data.moneyLost.length > 20) {
    score += 20;
  }

  // Score baseado em tamanho da empresa
  if (data.employeeCount) {
    const count = parseInt(data.employeeCount);
    if (count > 10) score += 15; // Empresas maiores = mais valor
  }

  // Score baseado em vontade de reduzir headcount
  if (data.wantReduceHeadcount === "sim" || data.wantReduceHeadcount === "yes") {
    score += 25; // Alta intenção de compra
  }

  // Score baseado em desafio principal
  if (data.mainChallenge && data.mainChallenge.length > 30) {
    score += 10;
  }

  return Math.min(score, 100); // Max 100
}

// Determinar prioridade baseado em score
function getPriority(score: number): "low" | "medium" | "high" | "hot" {
  if (score >= 80) return "hot";
  if (score >= 60) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export const leadsRouter = router({
  /**
   * Submeter formulário de qualificação
   */
  submitQualification: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        name: z.string().min(2),
        company: z.string().optional(),
        industry: z.string().optional(),
        painPoints: z.array(z.string()).optional(),
        timeWasted: z.string().optional(),
        moneyLost: z.string().optional(),
        employeeCount: z.string().optional(),
        wantReduceHeadcount: z.string().optional(),
        mainChallenge: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Calcular score e prioridade
      const score = calculateLeadScore(input);
      const priority = getPriority(score);

      // Inserir lead
      const result = await db.insert(leads).values({
        email: input.email,
        name: input.name,
        company: input.company,
        industry: input.industry,
        painPoints: input.painPoints ? JSON.stringify(input.painPoints) : null,
        timeWasted: input.timeWasted,
        moneyLost: input.moneyLost,
        employeeCount: input.employeeCount,
        wantReduceHeadcount: input.wantReduceHeadcount,
        mainChallenge: input.mainChallenge,
        score,
        priority,
        status: "new",
        source: "qualify_form",
      });

      const leadId = (result as any)[0]?.insertId || 1;

      return {
        success: true,
        leadId,
        score,
        priority,
        message: `Lead qualificado com sucesso! Score: ${score}/100`,
      };
    }),

  /**
   * Obter lead por email
   */
  getLeadByEmail: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db
        .select()
        .from(leads)
        .where(eq(leads.email, input.email))
        .limit(1);

      return result[0] || null;
    }),

  /**
   * Obter lead por ID
   */
  getLeadById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db
        .select()
        .from(leads)
        .where(eq(leads.id, input.id))
        .limit(1);

      return result[0] || null;
    }),

  /**
   * Registrar interação com lead
   */
  recordInteraction: publicProcedure
    .input(
      z.object({
        leadId: z.number(),
        type: z.string(), // 'chat', 'email', 'call', 'demo'
        description: z.string().optional(),
        outcome: z.string().optional(), // 'positive', 'neutral', 'negative'
        notes: z.string().optional(),
        duration: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.insert(leadInteractions).values({
        leadId: input.leadId,
        type: input.type,
        description: input.description,
        outcome: input.outcome,
        notes: input.notes,
        duration: input.duration,
      });

      return { success: true };
    }),

  /**
   * Obter leads por prioridade (para admin)
   */
  getLeadsByPriority: protectedProcedure
    .input(
      z.object({
        priority: z.enum(["low", "medium", "high", "hot"]).optional(),
        limit: z.number().default(50),
      })
    )
    .query(async ({ input, ctx }: any) => {
      const db = await getDb();
      if (!db) return [];

      // Apenas admin pode ver todos os leads
      if (ctx.user?.role !== "admin") {
        return [];
      }

      if (input.priority) {
        return await db
          .select()
          .from(leads)
          .where(eq(leads.priority, input.priority))
          .orderBy(desc(leads.score))
          .limit(input.limit);
      }

      return await db
        .select()
        .from(leads)
        .orderBy(desc(leads.score))
        .limit(input.limit);
    }),

  /**
   * Obter leads do usuário autenticado
   */
  getUserLeads: protectedProcedure
    .query(async ({ ctx }: any) => {
      const db = await getDb();
      if (!db) return [];

      // Retornar todos os leads (em produção, filtrar por user_id)
      return await db
        .select()
        .from(leads)
        .orderBy(desc(leads.createdAt))
        .limit(1000);
    }),

  /**
   * Obter conversões (leads com status 'closed')
   */
  getConversions: protectedProcedure
    .query(async ({ ctx }: any) => {
      const db = await getDb();
      if (!db) return [];

      // Retornar leads com status 'closed' ou 'qualified'
      return await db
        .select()
        .from(leads)
        .where(
          or(
            eq(leads.status, 'closed'),
            eq(leads.priority, 'hot')
          )
        )
        .orderBy(desc(leads.createdAt))
        .limit(1000);
    }),

  /**
   * Atualizar status do lead
   */
  updateLeadStatus: protectedProcedure
    .input(
      z.object({
        leadId: z.number(),
        status: z.enum(["new", "contacted", "qualified", "closed"]),
      })
    )
    .mutation(async ({ input, ctx }: any) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      // Apenas admin pode atualizar
      if (ctx.user?.role !== "admin") {
        throw new Error("Unauthorized");
      }

      await db
        .update(leads)
        .set({ status: input.status })
        .where(eq(leads.id, input.leadId));

      return { success: true };
    }),
});
