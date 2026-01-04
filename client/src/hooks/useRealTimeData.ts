import { useState, useEffect, useCallback } from 'react';

interface RealTimeMetrics {
  leads: number;
  conversions: number;
  revenue: number;
  calls: number;
  emails: number;
  meetings: number;
  activeTasks: number;
  pendingApprovals: number;
}

interface RealTimeActivity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'deal' | 'task' | 'alert';
  title: string;
  description: string;
  timestamp: Date;
  status: 'live' | 'completed' | 'pending';
  value?: number;
}

interface UseRealTimeDataReturn {
  metrics: RealTimeMetrics;
  activities: RealTimeActivity[];
  isLive: boolean;
  lastUpdated: Date;
  refreshData: () => void;
}

const generateRandomChange = (base: number, variance: number): number => {
  const change = Math.random() * variance * 2 - variance;
  return Math.max(0, Math.round(base + change));
};

const activityTypes: RealTimeActivity['type'][] = ['call', 'email', 'meeting', 'deal', 'task', 'alert'];

const activityTemplates = {
  call: [
    { title: 'Nova ligação recebida', description: 'Cliente interessado em automação' },
    { title: 'Follow-up agendado', description: 'Retorno marcado para amanhã' },
    { title: 'Demo concluída', description: 'Prospect qualificado com sucesso' },
  ],
  email: [
    { title: 'Email recebido', description: 'Solicitação de proposta comercial' },
    { title: 'Resposta automática enviada', description: 'Oliver respondeu automaticamente' },
    { title: 'Campanha ativa', description: 'Taxa de abertura: 34%' },
  ],
  meeting: [
    { title: 'Reunião iniciada', description: 'Apresentação de produto em andamento' },
    { title: 'Meeting agendada', description: 'Demo para nova empresa' },
    { title: 'Kickoff concluído', description: 'Novo cliente onboard' },
  ],
  deal: [
    { title: 'Proposta aceita', description: 'Contrato assinado!' },
    { title: 'Negociação ativa', description: 'Aguardando aprovação' },
    { title: 'Upsell identificado', description: 'Oportunidade de expansão' },
  ],
  task: [
    { title: 'Tarefa concluída', description: 'Automação configurada' },
    { title: 'Ação pendente', description: 'Aguardando revisão' },
    { title: 'Workflow ativo', description: 'Processando dados' },
  ],
  alert: [
    { title: 'Meta atingida!', description: 'Objetivo mensal cumprido' },
    { title: 'Novo lead qualificado', description: 'Score: 95 pontos' },
    { title: 'Automação executada', description: 'Oliver processou 15 leads' },
  ],
};

const generateActivity = (): RealTimeActivity => {
  const type = activityTypes[Math.floor(Math.random() * activityTypes.length)];
  const templates = activityTemplates[type];
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  return {
    id: `activity-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    title: template.title,
    description: template.description,
    timestamp: new Date(),
    status: Math.random() > 0.3 ? 'completed' : Math.random() > 0.5 ? 'live' : 'pending',
    value: type === 'deal' ? Math.round(Math.random() * 50000 + 5000) : undefined,
  };
};

export function useRealTimeData(updateInterval = 5000): UseRealTimeDataReturn {
  const [metrics, setMetrics] = useState<RealTimeMetrics>({
    leads: 127,
    conversions: 23,
    revenue: 89450,
    calls: 45,
    emails: 234,
    meetings: 12,
    activeTasks: 8,
    pendingApprovals: 3,
  });

  const [activities, setActivities] = useState<RealTimeActivity[]>([]);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const refreshData = useCallback(() => {
    setMetrics(prev => ({
      leads: generateRandomChange(prev.leads, 3),
      conversions: generateRandomChange(prev.conversions, 1),
      revenue: generateRandomChange(prev.revenue, 2500),
      calls: generateRandomChange(prev.calls, 2),
      emails: generateRandomChange(prev.emails, 5),
      meetings: generateRandomChange(prev.meetings, 1),
      activeTasks: generateRandomChange(prev.activeTasks, 2),
      pendingApprovals: generateRandomChange(prev.pendingApprovals, 1),
    }));

    if (Math.random() > 0.4) {
      const newActivity = generateActivity();
      setActivities(prev => [newActivity, ...prev].slice(0, 10));
    }

    setLastUpdated(new Date());
  }, []);

  useEffect(() => {
    const interval = setInterval(refreshData, updateInterval);
    return () => clearInterval(interval);
  }, [refreshData, updateInterval]);

  useEffect(() => {
    for (let i = 0; i < 5; i++) {
      setActivities(prev => [generateActivity(), ...prev]);
    }
  }, []);

  return {
    metrics,
    activities,
    isLive,
    lastUpdated,
    refreshData,
  };
}

export type { RealTimeMetrics, RealTimeActivity };
