/**
 * ElevenLabs Router - Text-to-Speech para voz humanizada do Oliver
 */

import { z } from 'zod';
import { router, publicProcedure } from '../_core/trpc';
import { generateSpeech, getAvailableVoices, testElevenLabsConnection } from '../services/elevenlabs';

export const elevenLabsRouter = router({
  /**
   * Gerar áudio a partir de texto
   */
  generateSpeech: publicProcedure
    .input(
      z.object({
        text: z.string().min(1).max(5000),
        language: z.enum(['pt', 'en', 'es']).optional().default('pt'),
        voiceId: z.string().optional(),
        stability: z.number().min(0).max(1).optional(),
        similarityBoost: z.number().min(0).max(1).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const result = await generateSpeech({
        text: input.text,
        language: input.language,
        voiceId: input.voiceId,
        stability: input.stability,
        similarityBoost: input.similarityBoost,
      });

      return result;
    }),

  /**
   * Obter lista de vozes disponíveis
   */
  getVoices: publicProcedure.query(async () => {
    const result = await getAvailableVoices();
    return result;
  }),

  /**
   * Testar conexão com ElevenLabs
   */
  testConnection: publicProcedure.query(async () => {
    const isConnected = await testElevenLabsConnection();
    return {
      success: isConnected,
      message: isConnected ? 'ElevenLabs connection successful' : 'ElevenLabs connection failed',
    };
  }),
});
