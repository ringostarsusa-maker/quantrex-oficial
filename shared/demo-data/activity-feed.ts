export interface DemoActivity {
  id: string;
  type: 'call_inbound' | 'call_outbound' | 'email_received' | 'email_sent' | 'lead_captured' | 'appointment_booked' | 'payment_received' | 'quote_sent' | 'task_completed' | 'reminder_sent';
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  color: string;
  contact?: {
    name: string;
    company?: string;
  };
  metadata?: Record<string, any>;
}

function getRelativeTimestamp(minutesAgo: number): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - minutesAgo);
  return now.toISOString();
}

export const demoActivities: DemoActivity[] = [
  {
    id: 'act-001',
    type: 'lead_captured',
    title: 'Novo Lead Capturado',
    description: 'Lead capturado via LinkedIn - empresa de tecnologia',
    timestamp: getRelativeTimestamp(2),
    icon: 'user-plus',
    color: 'green',
    contact: { name: 'Fernanda Oliveira', company: 'TechStart Solutions' },
    metadata: { source: 'LinkedIn', score: 85 }
  },
  {
    id: 'act-002',
    type: 'call_inbound',
    title: 'Chamada Recebida',
    description: 'Oliver atendeu e agendou demonstracao',
    timestamp: getRelativeTimestamp(8),
    icon: 'phone-incoming',
    color: 'blue',
    contact: { name: 'Ricardo Mendes', company: 'Industrias Mendes' },
    metadata: { duration: '4:32', outcome: 'Demo agendada', recording: true }
  },
  {
    id: 'act-003',
    type: 'email_sent',
    title: 'Email Automatico Enviado',
    description: 'Proposta comercial enviada automaticamente',
    timestamp: getRelativeTimestamp(15),
    icon: 'mail',
    color: 'purple',
    contact: { name: 'Maria Silva', company: 'TechCorp' },
    metadata: { template: 'Proposta Comercial', opened: false }
  },
  {
    id: 'act-004',
    type: 'payment_received',
    title: 'Pagamento Recebido',
    description: 'Fatura #2024-0089 paga via PIX',
    timestamp: getRelativeTimestamp(25),
    icon: 'credit-card',
    color: 'green',
    contact: { name: 'Carlos Rodrigues', company: 'InnovaTech' },
    metadata: { amount: 4500, method: 'PIX', invoice: '2024-0089' }
  },
  {
    id: 'act-005',
    type: 'call_outbound',
    title: 'Ligacao de Follow-up',
    description: 'Oliver realizou follow-up - cliente interessado',
    timestamp: getRelativeTimestamp(35),
    icon: 'phone-outgoing',
    color: 'cyan',
    contact: { name: 'Ana Costa', company: 'GrowthLab' },
    metadata: { duration: '6:15', outcome: 'Reuniao marcada', recording: true }
  },
  {
    id: 'act-006',
    type: 'quote_sent',
    title: 'Orcamento Gerado',
    description: 'Orcamento automatico com analise de custos',
    timestamp: getRelativeTimestamp(45),
    icon: 'file-text',
    color: 'amber',
    contact: { name: 'Roberto Fernandes', company: 'ScaleUp' },
    metadata: { value: 12500, margin: 32, laborHours: 40 }
  },
  {
    id: 'act-007',
    type: 'appointment_booked',
    title: 'Reuniao Agendada',
    description: 'Demo agendada para amanha as 14h',
    timestamp: getRelativeTimestamp(55),
    icon: 'calendar',
    color: 'indigo',
    contact: { name: 'Juliana Mendes', company: 'E-commerce Plus' },
    metadata: { date: 'Amanha 14:00', type: 'Demo', duration: 60 }
  },
  {
    id: 'act-008',
    type: 'email_received',
    title: 'Email Recebido',
    description: 'Resposta de cliente - confirmando interesse',
    timestamp: getRelativeTimestamp(70),
    icon: 'mail-open',
    color: 'blue',
    contact: { name: 'Pedro Santos', company: 'LogisTech' },
    metadata: { subject: 'RE: Proposta Quantrex', sentiment: 'positive' }
  },
  {
    id: 'act-009',
    type: 'reminder_sent',
    title: 'Lembrete de Pagamento',
    description: 'Lembrete automatico enviado - fatura vence hoje',
    timestamp: getRelativeTimestamp(90),
    icon: 'bell',
    color: 'orange',
    contact: { name: 'Luciana Ferreira', company: 'Digital Agency' },
    metadata: { invoice: '2024-0085', amount: 3200, daysOverdue: 0 }
  },
  {
    id: 'act-010',
    type: 'lead_captured',
    title: 'Lead via Google Maps',
    description: 'Empresa identificada em busca local',
    timestamp: getRelativeTimestamp(110),
    icon: 'map-pin',
    color: 'green',
    contact: { name: 'Empresa ABC Servicos', company: 'ABC Servicos' },
    metadata: { source: 'Google Maps', rating: 4.5, category: 'Servicos Profissionais' }
  },
  {
    id: 'act-011',
    type: 'task_completed',
    title: 'Tarefa Automatica Concluida',
    description: 'Relatorio mensal gerado e enviado',
    timestamp: getRelativeTimestamp(130),
    icon: 'check-circle',
    color: 'green',
    metadata: { task: 'Relatorio P&L Dezembro', automated: true }
  },
  {
    id: 'act-012',
    type: 'call_outbound',
    title: 'Ligacao de Cobranca',
    description: 'Oliver realizou cobranca amigavel - acordo feito',
    timestamp: getRelativeTimestamp(150),
    icon: 'phone',
    color: 'amber',
    contact: { name: 'Marcos Almeida', company: 'Construcoes MA' },
    metadata: { duration: '8:45', outcome: 'Parcelamento acordado', amount: 8500, recording: true }
  }
];

export function getRecentActivities(count: number = 10): DemoActivity[] {
  return demoActivities.slice(0, count);
}

export function getActivitiesByType(type: DemoActivity['type']): DemoActivity[] {
  return demoActivities.filter(a => a.type === type);
}

export function getActivitiesWithRecordings(): DemoActivity[] {
  return demoActivities.filter(a => a.metadata?.recording);
}
