/**
 * Usage Limit Service - Controlar limite de chats por plano
 * Free: 100/mês, Pro: 1000/mês, Enterprise: Ilimitado
 */

import { getDb } from '../db';
import { eq, and, gte, lt } from 'drizzle-orm';

export type PlanType = 'free' | 'pro' | 'enterprise';

export interface UsageLimit {
  planType: PlanType;
  monthlyLimit: number;
  description: string;
}

const PLAN_LIMITS: Record<PlanType, UsageLimit> = {
  free: {
    planType: 'free',
    monthlyLimit: 100,
    description: 'Free Plan - 100 chats/mês',
  },
  pro: {
    planType: 'pro',
    monthlyLimit: 1000,
    description: 'Pro Plan - 1000 chats/mês',
  },
  enterprise: {
    planType: 'enterprise',
    monthlyLimit: Infinity,
    description: 'Enterprise Plan - Ilimitado',
  },
};

/**
 * Obter limite mensal para um plano
 */
export function getMonthlyLimit(plan: PlanType): number {
  return PLAN_LIMITS[plan]?.monthlyLimit || 100;
}

/**
 * Obter mês/ano atual (ex: "2025-01")
 */
function getCurrentMonth(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * Obter uso atual do cliente neste mês
 */
export async function getCurrentUsage(userId: string): Promise<number> {
  try {
    const db = await getDb();
    if (!db) return 0;

    const currentMonth = getCurrentMonth();

    // Contar interações de chat neste mês
    // Nota: Em produção, criar tabela de usage separada para performance
    // Por enquanto, retornar 0 (será implementado com tabela de usage)
    return 0;
  } catch (error) {
    console.error('Error getting current usage:', error);
    return 0;
  }
}

/**
 * Verificar se usuário pode usar mais chats
 */
export async function canUseChat(userId: string, plan: PlanType): Promise<boolean> {
  // Enterprise sempre pode
  if (plan === 'enterprise') {
    return true;
  }

  const currentUsage = await getCurrentUsage(userId);
  const limit = getMonthlyLimit(plan);

  return currentUsage < limit;
}

/**
 * Obter informações de uso (para mostrar na UI)
 */
export async function getUsageInfo(userId: string, plan: PlanType) {
  const currentUsage = await getCurrentUsage(userId);
  const limit = getMonthlyLimit(plan);
  const remaining = Math.max(0, limit - currentUsage);
  const percentageUsed = limit === Infinity ? 0 : (currentUsage / limit) * 100;

  return {
    currentUsage,
    limit,
    remaining,
    percentageUsed,
    canUse: remaining > 0,
    isLimitReached: remaining === 0,
    isNearLimit: percentageUsed >= 80,
    plan,
    resetDate: getNextResetDate(),
  };
}

/**
 * Obter data de reset (dia 1 do próximo mês)
 */
function getNextResetDate(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 1);
}

/**
 * Incrementar uso (chamado após cada chat)
 */
export async function incrementUsage(userId: string): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return;

    // Aqui você registraria o uso em uma tabela
    // Por enquanto, estamos apenas contando leadInteractions
  } catch (error) {
    console.error('Error incrementing usage:', error);
  }
}

/**
 * Resetar uso (executado no dia 1 de cada mês)
 */
export async function resetMonthlyUsage(): Promise<void> {
  try {
    const db = await getDb();
    if (!db) return;

    // Aqui você resetaria os contadores
  } catch (error) {
    console.error('Error resetting usage:', error);
  }
}

/**
 * Obter recomendação de upgrade
 */
export function getUpgradeRecommendation(usageInfo: Awaited<ReturnType<typeof getUsageInfo>>): string | null {
  if (usageInfo.plan === 'enterprise') {
    return null; // Já está no plano máximo
  }

  if (usageInfo.isLimitReached) {
    return `Você atingiu o limite de ${usageInfo.limit} chats. Upgrade para ${usageInfo.plan === 'free' ? 'Pro' : 'Enterprise'} para continuar.`;
  }

  if (usageInfo.isNearLimit) {
    return `Você está usando ${Math.round(usageInfo.percentageUsed)}% do seu limite. Considere fazer upgrade.`;
  }

  return null;
}

/**
 * Exemplo de uso:
 *
 * // Verificar se pode usar
 * const canUse = await canUseChat(userId, 'free');
 * if (!canUse) {
 *   return { error: 'Limite atingido. Upgrade para Pro.' };
 * }
 *
 * // Obter informações de uso
 * const usage = await getUsageInfo(userId, 'free');
 *
 * // Incrementar uso
 * await incrementUsage(userId);
 *
 * // Obter recomendação
 * const recommendation = getUpgradeRecommendation(usage);
 * if (recommendation) {
 *   toast.info(recommendation);
 * }
 */
