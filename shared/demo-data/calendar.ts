export interface DemoCalendarEvent {
  id: string;
  title: string;
  description: string;
  start: string;
  end: string;
  type: 'meeting' | 'call' | 'demo' | 'followup' | 'internal';
  attendees: { name: string; email: string; status: 'confirmed' | 'pending' | 'declined' }[];
  location?: string;
  videoLink?: string;
  color: string;
  reminder: number;
}

const today = new Date();
const formatDate = (daysOffset: number, hours: number, minutes: number = 0) => {
  const date = new Date(today);
  date.setDate(date.getDate() + daysOffset);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

export const demoCalendarEvents: DemoCalendarEvent[] = [
  {
    id: 'demo-event-1',
    title: 'Demo - InnovaTech Brasil',
    description: 'Demonstracao completa da plataforma para Carlos Rodrigues e equipe de lideranca.',
    start: formatDate(1, 10, 0),
    end: formatDate(1, 11, 30),
    type: 'demo',
    attendees: [
      { name: 'Carlos Rodrigues', email: 'carlos@innovatech.demo', status: 'confirmed' },
      { name: 'Equipe Comercial', email: 'comercial@innovatech.demo', status: 'pending' },
    ],
    videoLink: 'https://meet.quantrex.ai/demo-innovatech',
    color: '#3B82F6',
    reminder: 30,
  },
  {
    id: 'demo-event-2',
    title: 'Call de Follow-up - GrowthLab',
    description: 'Acompanhamento apos download do ebook. Qualificar interesse.',
    start: formatDate(1, 14, 0),
    end: formatDate(1, 14, 30),
    type: 'call',
    attendees: [
      { name: 'Ana Beatriz Costa', email: 'ana.costa@growthlab.demo', status: 'confirmed' },
    ],
    color: '#10B981',
    reminder: 15,
  },
  {
    id: 'demo-event-3',
    title: 'Reuniao de Suporte - TechCorp',
    description: 'Resolver problema de integracao com Salesforce.',
    start: formatDate(0, 15, 0),
    end: formatDate(0, 15, 45),
    type: 'meeting',
    attendees: [
      { name: 'Maria Silva', email: 'maria.silva@techcorp.demo', status: 'confirmed' },
    ],
    videoLink: 'https://meet.quantrex.ai/suporte-techcorp',
    color: '#F59E0B',
    reminder: 15,
  },
  {
    id: 'demo-event-4',
    title: 'Reuniao Interna - Pipeline Review',
    description: 'Revisao semanal do pipeline de vendas com a equipe.',
    start: formatDate(2, 9, 0),
    end: formatDate(2, 10, 0),
    type: 'internal',
    attendees: [
      { name: 'Equipe de Vendas', email: 'vendas@quantrex.ai', status: 'confirmed' },
    ],
    location: 'Sala de Reunioes 1',
    color: '#8B5CF6',
    reminder: 10,
  },
  {
    id: 'demo-event-5',
    title: 'Follow-up - E-commerce Plus',
    description: 'Enviar case study de varejo e agendar demo.',
    start: formatDate(2, 11, 0),
    end: formatDate(2, 11, 30),
    type: 'followup',
    attendees: [
      { name: 'Juliana Mendes', email: 'juliana@ecommerceplus.demo', status: 'pending' },
    ],
    color: '#EC4899',
    reminder: 15,
  },
  {
    id: 'demo-event-6',
    title: 'Reuniao de Renovacao - RetailMaster',
    description: 'Discutir expansao para 3 novas lojas e renovacao do contrato.',
    start: formatDate(3, 14, 0),
    end: formatDate(3, 15, 0),
    type: 'meeting',
    attendees: [
      { name: 'Fernanda Lima', email: 'fernanda@retailmaster.demo', status: 'confirmed' },
    ],
    videoLink: 'https://meet.quantrex.ai/retailmaster-renovacao',
    color: '#3B82F6',
    reminder: 30,
  },
  {
    id: 'demo-event-7',
    title: 'Tentativa de Winback - Fintech BR',
    description: 'Ligar para Lucas Santos para entender motivo do churn e oferecer condicoes especiais.',
    start: formatDate(5, 10, 0),
    end: formatDate(5, 10, 30),
    type: 'call',
    attendees: [
      { name: 'Lucas Santos', email: 'lucas@fintechbr.demo', status: 'pending' },
    ],
    color: '#EF4444',
    reminder: 15,
  },
];

export const demoCalendarStats = {
  todayEvents: demoCalendarEvents.filter(e => {
    const eventDate = new Date(e.start);
    return eventDate.toDateString() === today.toDateString();
  }).length,
  thisWeekEvents: demoCalendarEvents.length,
  upcomingDemos: demoCalendarEvents.filter(e => e.type === 'demo').length,
  pendingConfirmations: demoCalendarEvents.flatMap(e => e.attendees).filter(a => a.status === 'pending').length,
};
