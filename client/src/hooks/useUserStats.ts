/**
 * Hook useUserStats - Busca estatísticas reais do usuário
 * Conecta ao Supabase para trazer dados de leads, conversões, etc
 */

import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';

export interface UserStats {
  totalLeads: number;
  conversions: number;
  conversionRate: number;
  estimatedSavings: number;
  thisWeekLeads: number;
  thisWeekConversions: number;
  topPriority: 'hot' | 'high' | 'medium' | 'low' | null;
  averageScore: number;
}

export function useUserStats() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Query para buscar leads do usuário
  const leadsQuery = trpc.leads.getUserLeads.useQuery(undefined, {
    enabled: true,
    retry: 1,
  });

  // Query para buscar conversões
  const conversionsQuery = trpc.leads.getConversions.useQuery(undefined, {
    enabled: true,
    retry: 1,
  });

  useEffect(() => {
    if (leadsQuery.isLoading || conversionsQuery.isLoading) {
      setLoading(true);
      return;
    }

    try {
      const leads = leadsQuery.data || [];
      const conversions = conversionsQuery.data || [];

      // Calcular estatísticas
      const totalLeads = leads.length;
      const totalConversions = conversions.length;
      const conversionRate = totalLeads > 0 ? (totalConversions / totalLeads) * 100 : 0;

      // Estimar economia (R$ 150 por lead qualificado, R$ 500 por conversão)
      const estimatedSavings = totalLeads * 150 + totalConversions * 500;

      // Leads desta semana
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      const thisWeekLeads = leads.filter(
        (lead: any) => new Date(lead.createdAt) > oneWeekAgo
      ).length;
      const thisWeekConversions = conversions.filter(
        (conv: any) => new Date(conv.createdAt) > oneWeekAgo
      ).length;

      // Top priority
      const topPriority = (leads.length > 0
        ? (leads.reduce((max: any, lead: any) => 
            (lead.priority === 'hot' || (max && lead.priority === 'high' && max.priority !== 'hot'))
              ? lead
              : max
          )?.priority || null)
        : null) as 'hot' | 'high' | 'medium' | 'low' | null;

      // Average score
      const averageScore = leads.length > 0
        ? Math.round(leads.reduce((sum: number, lead: any) => sum + (lead.score || 0), 0) / leads.length)
        : 0;

      setStats({
        totalLeads,
        conversions: totalConversions,
        conversionRate: Math.round(conversionRate * 10) / 10,
        estimatedSavings,
        thisWeekLeads,
        thisWeekConversions,
        topPriority,
        averageScore,
      });

      setError(null);
    } catch (err) {
      console.error('Error calculating stats:', err);
      setError('Erro ao carregar estatísticas');
    } finally {
      setLoading(false);
    }
  }, [leadsQuery.data, conversionsQuery.data, leadsQuery.isLoading, conversionsQuery.isLoading]);

  return {
    stats,
    loading,
    error,
    refetch: () => {
      leadsQuery.refetch();
      conversionsQuery.refetch();
    },
  };
}
