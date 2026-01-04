/**
 * Automation Router - Claude-powered automation engine
 */

import { router, publicProcedure } from '../_core/trpc';
import { z } from 'zod';
import {
  generateAutomations,
  generatePersonalizedExperience,
  readAndSummarize,
  generateDynamicContent,
  suggestPageActions,
} from '../services/automation';

export const automationRouter = router({
  /**
   * Gerar automações baseado no comportamento do usuário
   */
  generateAutomations: publicProcedure
    .input(
      z.object({
        pageViews: z.array(z.string()),
        timeOnPage: z.number(),
        interactions: z.array(z.string()),
        sentiment: z.string(),
        lastAction: z.string(),
        engagementScore: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      const actions = await generateAutomations({
        pageViews: input.pageViews,
        timeOnPage: input.timeOnPage,
        interactions: input.interactions,
        sentiment: input.sentiment,
        lastAction: input.lastAction,
        engagementScore: input.engagementScore,
      });
      return actions;
    }),

  /**
   * Gerar experiência personalizada
   */
  personalizeExperience: publicProcedure
    .input(
      z.object({
        pageViews: z.array(z.string()),
        timeOnPage: z.number(),
        interactions: z.array(z.string()),
        sentiment: z.string(),
        lastAction: z.string(),
        engagementScore: z.number(),
        userProfile: z.record(z.string(), z.any()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const behavior = {
        pageViews: input.pageViews,
        timeOnPage: input.timeOnPage,
        interactions: input.interactions,
        sentiment: input.sentiment,
        lastAction: input.lastAction,
        engagementScore: input.engagementScore,
      };
      const experience = await generatePersonalizedExperience(behavior, input.userProfile || {});
      return experience;
    }),

  /**
   * Ler e resumir conteúdo
   */
  readAndSummarize: publicProcedure
    .input(
      z.object({
        content: z.string(),
        maxLength: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const summary = await readAndSummarize(input.content, input.maxLength);
      return { summary };
    }),

  /**
   * Gerar conteúdo dinâmico
   */
  generateContent: publicProcedure
    .input(
      z.object({
        context: z.string(),
        type: z.enum(['headline', 'description', 'cta', 'notification']),
      })
    )
    .mutation(async ({ input }) => {
      const content = await generateDynamicContent(input.context, input.type);
      return { content };
    }),

  /**
   * Sugerir ações ao mudar de página
   */
  suggestPageActions: publicProcedure
    .input(
      z.object({
        currentPage: z.string(),
        previousPage: z.string(),
        userHistory: z.array(z.string()),
      })
    )
    .mutation(async ({ input }) => {
      const actions = await suggestPageActions(
        input.currentPage,
        input.previousPage,
        input.userHistory
      );
      return { actions };
    }),
});
