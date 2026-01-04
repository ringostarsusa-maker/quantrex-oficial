export interface DemoMetric {
  id: string;
  name: string;
  value: number;
  formattedValue: string;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  target: number;
  progress: number;
  trend: number[];
  category: 'marketing' | 'sales' | 'finance' | 'operations';
}

export const demoMetrics: DemoMetric[] = [
  {
    id: 'visitors',
    name: 'Visitantes do Site',
    value: 12400,
    formattedValue: '12.4K',
    change: 12.5,
    changeType: 'increase',
    target: 15000,
    progress: 82,
    trend: [8200, 9100, 10500, 11200, 11800, 12400],
    category: 'marketing',
  },
  {
    id: 'leads',
    name: 'Leads Gerados',
    value: 520,
    formattedValue: '520',
    change: 8.2,
    changeType: 'increase',
    target: 600,
    progress: 87,
    trend: [380, 420, 450, 480, 495, 520],
    category: 'marketing',
  },
  {
    id: 'conversion',
    name: 'Taxa de Conversao',
    value: 4.2,
    formattedValue: '4.2%',
    change: 0.3,
    changeType: 'increase',
    target: 5.0,
    progress: 84,
    trend: [3.5, 3.7, 3.9, 4.0, 4.1, 4.2],
    category: 'sales',
  },
  {
    id: 'revenue',
    name: 'Receita Mensal',
    value: 285000,
    formattedValue: 'R$ 285K',
    change: 15.3,
    changeType: 'increase',
    target: 300000,
    progress: 95,
    trend: [220000, 235000, 250000, 265000, 275000, 285000],
    category: 'finance',
  },
  {
    id: 'cac',
    name: 'CAC (Custo por Cliente)',
    value: 95,
    formattedValue: 'R$ 95',
    change: 12,
    changeType: 'decrease',
    target: 85,
    progress: 89,
    trend: [120, 115, 105, 100, 97, 95],
    category: 'finance',
  },
  {
    id: 'ltv',
    name: 'LTV (Valor do Cliente)',
    value: 4200,
    formattedValue: 'R$ 4.2K',
    change: 8.5,
    changeType: 'increase',
    target: 5000,
    progress: 84,
    trend: [3500, 3700, 3900, 4000, 4100, 4200],
    category: 'finance',
  },
  {
    id: 'churn',
    name: 'Taxa de Churn',
    value: 2.1,
    formattedValue: '2.1%',
    change: -0.4,
    changeType: 'increase',
    target: 2.0,
    progress: 95,
    trend: [3.2, 2.9, 2.6, 2.4, 2.2, 2.1],
    category: 'operations',
  },
  {
    id: 'nps',
    name: 'NPS (Satisfacao)',
    value: 72,
    formattedValue: '72',
    change: 5,
    changeType: 'increase',
    target: 80,
    progress: 90,
    trend: [58, 62, 65, 68, 70, 72],
    category: 'operations',
  },
];

export const demoFunnelData = [
  { stage: 'Impressoes', value: 125000, percentage: 100 },
  { stage: 'Cliques', value: 8500, percentage: 6.8 },
  { stage: 'Visitantes', value: 7200, percentage: 5.76 },
  { stage: 'Leads', value: 520, percentage: 0.42 },
  { stage: 'Oportunidades', value: 156, percentage: 0.12 },
  { stage: 'Vendas', value: 58, percentage: 0.05 },
];

export const demoRevenueBySource = [
  { source: 'Google Ads', value: 95000, percentage: 33 },
  { source: 'LinkedIn', value: 68000, percentage: 24 },
  { source: 'Organico', value: 57000, percentage: 20 },
  { source: 'Referral', value: 42000, percentage: 15 },
  { source: 'Outros', value: 23000, percentage: 8 },
];

export const demoInsights = [
  {
    id: 'insight-1',
    type: 'opportunity',
    severity: 'high',
    title: 'Oportunidade de crescimento identificada',
    description: 'Taxa de conversao de leads para oportunidades esta 23% abaixo da media do setor. Otimizar o processo de qualificacao pode aumentar vendas em 15%.',
    impact: '+15% vendas',
    actionRequired: true,
  },
  {
    id: 'insight-2',
    type: 'warning',
    severity: 'medium',
    title: 'CAC aumentou 12% este mes',
    description: 'O custo de aquisicao de clientes subiu de R$85 para R$95. Revisar campanhas de Google Ads pode reduzir custos.',
    impact: '-12% CAC',
    actionRequired: true,
  },
  {
    id: 'insight-3',
    type: 'success',
    severity: 'info',
    title: 'Meta de leads atingida',
    description: 'Parabens! A meta mensal de 500 leads foi superada em 4%. Continue investindo em conteudo organico.',
    impact: '+4% meta',
    actionRequired: false,
  },
  {
    id: 'insight-4',
    type: 'opportunity',
    severity: 'medium',
    title: 'Potencial de upsell detectado',
    description: '3 clientes estao prontos para upgrade. RetailMaster, TechCorp e ScaleUp Consulting mostram sinais de expansao.',
    impact: '+R$ 45K MRR',
    actionRequired: true,
  },
];
