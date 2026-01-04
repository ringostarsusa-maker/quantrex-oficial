/**
 * Sentiment Router - Análise de sentimento com Claude
 */

import { router, publicProcedure } from '../_core/trpc';
import { z } from 'zod';
import { analyzeSentiment, findRelevantVideos, generateCTA } from '../services/claude-sentiment';

export const sentimentRouter = router({
  /**
   * Analisar sentimento das mensagens
   */
  analyze: publicProcedure
    .input(
      z.object({
        messages: z.array(
          z.object({
            role: z.string(),
            content: z.string(),
          })
        ),
      })
    )
    .mutation(async ({ input }) => {
      const analysis = await analyzeSentiment(input.messages);
      return analysis;
    }),

  /**
   * Encontrar vídeos recomendados
   */
  findVideos: publicProcedure
    .input(
      z.object({
        sentiment: z.enum(['hesitant', 'confused', 'excited', 'objecting', 'interested', 'neutral']),
        topic: z.string(),
        conversationContext: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const videos = await findRelevantVideos(
        input.sentiment,
        input.topic,
        input.conversationContext
      );
      return videos;
    }),

  /**
   * Gerar CTA baseado no sentimento
   */
  generateCTA: publicProcedure
    .input(
      z.object({
        sentiment: z.enum(['hesitant', 'confused', 'excited', 'objecting', 'interested', 'neutral']),
      })
    )
    .query(({ input }) => {
      const cta = generateCTA(input.sentiment);
      return cta;
    }),
});
