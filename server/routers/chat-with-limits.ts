/**
 * Chat Router com Retry e Limite de Uso
 * Integra tratamento de erros robusto com limite de chats por plano
 */

import { router, publicProcedure } from '../_core/trpc';
import { z } from 'zod';
import { retryWithFallback, isRetryableError } from '../services/retry';
import { canUseChat, getUsageInfo, incrementUsage } from '../services/usage-limit';
import { Anthropic } from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const chatWithLimitsRouter = router({
  /**
   * Enviar mensagem com retry automático e limite de uso
   */
  sendMessageWithRetry: publicProcedure
    .input(
      z.object({
        message: z.string().min(1),
        userId: z.string(),
        plan: z.enum(['free', 'pro', 'enterprise']),
        language: z.enum(['pt', 'en', 'es']).default('pt'),
      })
    )
    .mutation(async ({ input }) => {
      const { message, userId, plan, language } = input;

      // 1. Verificar limite de uso
      const canUse = await canUseChat(userId, plan);
      if (!canUse) {
        const usage = await getUsageInfo(userId, plan);
        return {
          success: false,
          error: `Limite atingido: ${usage.currentUsage}/${usage.limit} chats`,
          usage,
          recommendation: `Upgrade para ${plan === 'free' ? 'Pro' : 'Enterprise'} para continuar`,
        };
      }

      // 2. Enviar mensagem com retry automático
      try {
        const response = await retryWithFallback(
          // Primary: Claude API
          () =>
            anthropic.messages.create({
              model: 'claude-3-5-sonnet-20241022',
              max_tokens: 500,
              system: `Você é Oliver, assistente de vendas da Quantrex. Responda em ${language === 'pt' ? 'português' : language === 'en' ? 'inglês' : 'espanhol'}.`,
              messages: [
                {
                  role: 'user',
                  content: message,
                },
              ],
            }),
          // Fallback: Resposta genérica se Claude falhar
          () =>
            Promise.resolve({
              content: [
                {
                  type: 'text' as const,
                  text: language === 'pt'
                    ? 'Desculpe, estou tendo dificuldades no momento. Por favor, tente novamente em alguns segundos.'
                    : language === 'en'
                      ? 'Sorry, I\'m having difficulties right now. Please try again in a few seconds.'
                      : 'Disculpe, estoy teniendo dificultades en este momento. Por favor, inténtelo de nuevo en unos segundos.',
                },
              ],
            } as any),
          {
            maxRetries: 3,
            initialDelayMs: 1000,
            onRetry: (attempt, error) => {
            },
          }
        );

        // 3. Incrementar uso
        await incrementUsage(userId);

        // 4. Obter informações de uso
        const usage = await getUsageInfo(userId, plan);

        // 5. Extrair resposta
        const responseText =
          response.content[0].type === 'text' ? response.content[0].text : 'Sem resposta';

        return {
          success: true,
          message: responseText,
          usage,
          warning: usage.isNearLimit
            ? `Você está usando ${Math.round(usage.percentageUsed)}% do seu limite. Considere fazer upgrade.`
            : null,
        };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';

        // Se erro é retryable, informar que será tentado novamente
        if (error instanceof Error && isRetryableError(error)) {
          return {
            success: false,
            error: 'Erro temporário. Tentando novamente...',
            isRetryable: true,
            originalError: errorMessage,
          };
        }

        // Se erro não é retryable, falha imediatamente
        return {
          success: false,
          error: 'Erro ao processar mensagem',
          isRetryable: false,
          originalError: errorMessage,
        };
      }
    }),

  /**
   * Obter informações de uso do cliente
   */
  getUsage: publicProcedure
    .input(
      z.object({
        userId: z.string(),
        plan: z.enum(['free', 'pro', 'enterprise']),
      })
    )
    .query(async ({ input }) => {
      const usage = await getUsageInfo(input.userId, input.plan);
      return usage;
    }),

  /**
   * Testar retry com falha simulada
   */
  testRetry: publicProcedure
    .input(
      z.object({
        shouldFail: z.boolean().default(true),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const result = await retryWithFallback(
          () => {
            if (input.shouldFail) {
              throw new Error('Simulated API failure');
            }
            return Promise.resolve({ success: true, message: 'API call succeeded' });
          },
          () => Promise.resolve({ success: true, message: 'Fallback executed' }),
          {
            maxRetries: 2,
            initialDelayMs: 500,
          }
        );

        return { success: true, result };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    }),
});

/**
 * Exemplo de uso no frontend:
 *
 * // Enviar mensagem com retry
 * const response = await trpc.chatWithLimits.sendMessageWithRetry.mutate({
 *   message: 'Qual é o maior desafio da sua empresa?',
 *   userId: 'user-123',
 *   plan: 'free',
 *   language: 'pt',
 * });
 *
 * if (response.success) {
 *   if (response.warning) {
 *     toast.warning(response.warning);
 *   }
 * } else {
 *   console.error('Erro:', response.error);
 *   if (response.isRetryable) {
 *     // Tentar novamente automaticamente
 *   }
 * }
 */
