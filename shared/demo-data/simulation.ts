export interface DemoSimulationDay {
  day: number;
  date: string;
  activities: DemoSimulationActivity[];
  metrics: {
    newLeads: number;
    callsMade: number;
    callsReceived: number;
    emailsSent: number;
    emailsReceived: number;
    appointmentsBooked: number;
    dealsWon: number;
    revenue: number;
  };
}

export interface DemoSimulationActivity {
  time: string;
  type: 'lead' | 'call_in' | 'call_out' | 'email_in' | 'email_out' | 'appointment' | 'deal' | 'payment' | 'task';
  title: string;
  description: string;
  automated: boolean;
  contact?: string;
  value?: number;
}

function formatTime(hours: number, minutes: number): string {
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}

function getDateForDay(dayOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return date.toISOString().split('T')[0];
}

export const demoSimulationDays: DemoSimulationDay[] = [
  {
    day: 1,
    date: getDateForDay(0),
    activities: [
      { time: formatTime(8, 30), type: 'lead', title: 'Novo Lead - LinkedIn', description: 'Fernanda Oliveira da TechStart Solutions', automated: true, contact: 'Fernanda Oliveira' },
      { time: formatTime(9, 15), type: 'lead', title: 'Novo Lead - Google Maps', description: 'Empresa ABC Servicos identificada', automated: true, contact: 'ABC Servicos' },
      { time: formatTime(9, 45), type: 'call_in', title: 'Chamada Recebida', description: 'Oliver atendeu - Ricardo Mendes (Industrias Mendes)', automated: true, contact: 'Ricardo Mendes' },
      { time: formatTime(10, 30), type: 'email_out', title: 'Email Automatico', description: 'Proposta enviada para TechStart Solutions', automated: true, contact: 'Fernanda Oliveira' },
      { time: formatTime(11, 0), type: 'appointment', title: 'Demo Agendada', description: 'Demonstracao marcada para amanha 14h', automated: true, contact: 'Ricardo Mendes' },
      { time: formatTime(14, 0), type: 'call_out', title: 'Follow-up Automatico', description: 'Oliver ligou para Ana Costa (GrowthLab)', automated: true, contact: 'Ana Costa' },
      { time: formatTime(15, 30), type: 'lead', title: 'Novo Lead - Formulario', description: 'Pedro Santos da LogisTech', automated: false, contact: 'Pedro Santos' },
      { time: formatTime(16, 0), type: 'email_in', title: 'Email Recebido', description: 'Resposta positiva de Pedro Santos', automated: false, contact: 'Pedro Santos' },
      { time: formatTime(17, 0), type: 'task', title: 'Relatorio Gerado', description: 'Resumo diario enviado automaticamente', automated: true },
    ],
    metrics: { newLeads: 3, callsMade: 1, callsReceived: 1, emailsSent: 2, emailsReceived: 1, appointmentsBooked: 1, dealsWon: 0, revenue: 0 },
  },
  {
    day: 2,
    date: getDateForDay(1),
    activities: [
      { time: formatTime(8, 0), type: 'email_out', title: 'Lembretes Enviados', description: 'Lembrete de demo para Ricardo Mendes', automated: true, contact: 'Ricardo Mendes' },
      { time: formatTime(9, 0), type: 'call_out', title: 'Cobranca Amigavel', description: 'Oliver ligou para Digital Agency - fatura vencida', automated: true, contact: 'Luciana Ferreira' },
      { time: formatTime(10, 30), type: 'lead', title: 'Novo Lead - Yelp', description: 'Restaurante Sabor & Arte encontrado', automated: true, contact: 'Sabor & Arte' },
      { time: formatTime(14, 0), type: 'appointment', title: 'Demo Realizada', description: 'Demonstracao com Ricardo Mendes concluida', automated: false, contact: 'Ricardo Mendes' },
      { time: formatTime(14, 45), type: 'email_out', title: 'Proposta Enviada', description: 'Orcamento detalhado para Industrias Mendes', automated: true, contact: 'Ricardo Mendes', value: 28000 },
      { time: formatTime(16, 0), type: 'payment', title: 'Pagamento Recebido', description: 'Digital Agency pagou fatura atrasada', automated: false, contact: 'Luciana Ferreira', value: 12000 },
      { time: formatTime(17, 30), type: 'call_in', title: 'Chamada Recebida', description: 'Suporte tecnico - Juliana (E-commerce Plus)', automated: true, contact: 'Juliana Mendes' },
    ],
    metrics: { newLeads: 1, callsMade: 1, callsReceived: 1, emailsSent: 3, emailsReceived: 0, appointmentsBooked: 0, dealsWon: 0, revenue: 12000 },
  },
  {
    day: 3,
    date: getDateForDay(2),
    activities: [
      { time: formatTime(8, 30), type: 'email_in', title: 'Email Recebido', description: 'Ricardo Mendes confirma interesse', automated: false, contact: 'Ricardo Mendes' },
      { time: formatTime(9, 0), type: 'call_out', title: 'Ligacao de Fechamento', description: 'Oliver ligou para fechar com Ricardo', automated: true, contact: 'Ricardo Mendes' },
      { time: formatTime(10, 0), type: 'deal', title: 'Negocio Fechado!', description: 'Industrias Mendes assinou contrato', automated: false, contact: 'Ricardo Mendes', value: 28000 },
      { time: formatTime(11, 30), type: 'lead', title: 'Novo Lead - Referral', description: 'Indicacao de Ricardo - empresa parceira', automated: false, contact: 'Empresa Parceira' },
      { time: formatTime(14, 0), type: 'email_out', title: 'Onboarding Iniciado', description: 'Emails de boas-vindas enviados', automated: true, contact: 'Ricardo Mendes' },
      { time: formatTime(15, 0), type: 'call_out', title: 'Follow-up Lead Frio', description: 'Oliver reengajou ABC Servicos', automated: true, contact: 'ABC Servicos' },
      { time: formatTime(16, 30), type: 'appointment', title: 'Reuniao Agendada', description: 'Demo marcada com Fernanda (TechStart)', automated: true, contact: 'Fernanda Oliveira' },
    ],
    metrics: { newLeads: 1, callsMade: 2, callsReceived: 0, emailsSent: 2, emailsReceived: 1, appointmentsBooked: 1, dealsWon: 1, revenue: 28000 },
  },
  {
    day: 4,
    date: getDateForDay(3),
    activities: [
      { time: formatTime(8, 0), type: 'task', title: 'Relatorio Semanal', description: 'P&L da semana gerado automaticamente', automated: true },
      { time: formatTime(9, 30), type: 'call_in', title: 'Chamada Recebida', description: 'Novo prospect interessado via site', automated: true, contact: 'Cliente Novo' },
      { time: formatTime(10, 0), type: 'lead', title: 'Lead Qualificado', description: 'Score 85 - alto potencial', automated: true, contact: 'Cliente Novo' },
      { time: formatTime(11, 0), type: 'email_out', title: 'Sequencia Iniciada', description: 'Nurturing automatico para novos leads', automated: true },
      { time: formatTime(14, 30), type: 'appointment', title: 'Demo Realizada', description: 'Apresentacao para TechStart concluida', automated: false, contact: 'Fernanda Oliveira' },
      { time: formatTime(16, 0), type: 'email_in', title: 'Feedback Positivo', description: 'TechStart solicitou proposta formal', automated: false, contact: 'Fernanda Oliveira' },
      { time: formatTime(17, 0), type: 'email_out', title: 'Proposta Enviada', description: 'Orcamento personalizado enviado', automated: true, contact: 'Fernanda Oliveira', value: 35000 },
    ],
    metrics: { newLeads: 1, callsMade: 0, callsReceived: 1, emailsSent: 3, emailsReceived: 1, appointmentsBooked: 0, dealsWon: 0, revenue: 0 },
  },
  {
    day: 5,
    date: getDateForDay(4),
    activities: [
      { time: formatTime(9, 0), type: 'call_out', title: 'Follow-up TechStart', description: 'Oliver confirmou interesse de Fernanda', automated: true, contact: 'Fernanda Oliveira' },
      { time: formatTime(10, 30), type: 'payment', title: 'Pagamento Recebido', description: 'TechCorp pagou fatura mensal', automated: false, contact: 'Maria Silva', value: 35000 },
      { time: formatTime(11, 0), type: 'lead', title: 'Leads Web Scraping', description: '5 empresas identificadas no setor tech', automated: true },
      { time: formatTime(14, 0), type: 'email_out', title: 'Outreach Automatico', description: 'Emails frios para novos prospects', automated: true },
      { time: formatTime(15, 30), type: 'call_in', title: 'Retorno de Lead', description: 'ABC Servicos ligou interessado', automated: true, contact: 'ABC Servicos' },
      { time: formatTime(16, 0), type: 'appointment', title: 'Demo Agendada', description: 'ABC Servicos quer ver plataforma', automated: true, contact: 'ABC Servicos' },
      { time: formatTime(17, 30), type: 'deal', title: 'Negocio Fechado!', description: 'TechStart Solutions assinou!', automated: false, contact: 'Fernanda Oliveira', value: 35000 },
    ],
    metrics: { newLeads: 5, callsMade: 1, callsReceived: 1, emailsSent: 6, emailsReceived: 0, appointmentsBooked: 1, dealsWon: 1, revenue: 70000 },
  },
  {
    day: 6,
    date: getDateForDay(5),
    activities: [
      { time: formatTime(8, 30), type: 'email_out', title: 'Onboarding TechStart', description: 'Setup inicial configurado', automated: true, contact: 'Fernanda Oliveira' },
      { time: formatTime(10, 0), type: 'call_out', title: 'Check-in Cliente', description: 'Oliver verificou satisfacao de Ricardo', automated: true, contact: 'Ricardo Mendes' },
      { time: formatTime(11, 30), type: 'lead', title: 'Referral Recebido', description: 'Fernanda indicou 2 empresas', automated: false, contact: 'Novos Leads' },
      { time: formatTime(14, 0), type: 'appointment', title: 'Demo ABC Servicos', description: 'Demonstracao completa realizada', automated: false, contact: 'ABC Servicos' },
      { time: formatTime(15, 30), type: 'email_out', title: 'Proposta Express', description: 'Orcamento enviado em 1 hora', automated: true, contact: 'ABC Servicos', value: 18000 },
      { time: formatTime(17, 0), type: 'task', title: 'Metricas Atualizadas', description: 'Dashboard semanal publicado', automated: true },
    ],
    metrics: { newLeads: 2, callsMade: 1, callsReceived: 0, emailsSent: 3, emailsReceived: 0, appointmentsBooked: 0, dealsWon: 0, revenue: 0 },
  },
  {
    day: 7,
    date: getDateForDay(6),
    activities: [
      { time: formatTime(9, 0), type: 'call_in', title: 'Fechamento Rapido', description: 'ABC Servicos ligou para fechar', automated: true, contact: 'ABC Servicos' },
      { time: formatTime(9, 30), type: 'deal', title: 'Negocio Fechado!', description: 'ABC Servicos no plano Pro', automated: false, contact: 'ABC Servicos', value: 18000 },
      { time: formatTime(10, 0), type: 'payment', title: 'Pagamento Imediato', description: 'ABC Servicos pagou via PIX', automated: false, contact: 'ABC Servicos', value: 18000 },
      { time: formatTime(11, 0), type: 'task', title: 'Relatorio Semanal', description: 'Resumo completo da semana', automated: true },
      { time: formatTime(14, 0), type: 'email_out', title: 'Newsletter Clientes', description: 'Updates e dicas enviados', automated: true },
      { time: formatTime(15, 0), type: 'lead', title: 'Leads Qualificados', description: 'Pipeline atualizado com 12 novos leads', automated: true },
      { time: formatTime(16, 30), type: 'task', title: 'Forecast Atualizado', description: 'Previsao de faturamento proximo mes', automated: true },
    ],
    metrics: { newLeads: 12, callsMade: 0, callsReceived: 1, emailsSent: 2, emailsReceived: 0, appointmentsBooked: 0, dealsWon: 1, revenue: 18000 },
  },
];

export function getSimulationSummary() {
  const totals = demoSimulationDays.reduce((acc, day) => ({
    leads: acc.leads + day.metrics.newLeads,
    callsMade: acc.callsMade + day.metrics.callsMade,
    callsReceived: acc.callsReceived + day.metrics.callsReceived,
    emailsSent: acc.emailsSent + day.metrics.emailsSent,
    emailsReceived: acc.emailsReceived + day.metrics.emailsReceived,
    appointments: acc.appointments + day.metrics.appointmentsBooked,
    deals: acc.deals + day.metrics.dealsWon,
    revenue: acc.revenue + day.metrics.revenue,
  }), {
    leads: 0,
    callsMade: 0,
    callsReceived: 0,
    emailsSent: 0,
    emailsReceived: 0,
    appointments: 0,
    deals: 0,
    revenue: 0,
  });
  
  const automatedActivities = demoSimulationDays
    .flatMap(d => d.activities)
    .filter(a => a.automated).length;
  
  const totalActivities = demoSimulationDays
    .flatMap(d => d.activities).length;
  
  return {
    ...totals,
    totalActivities,
    automatedActivities,
    automationRate: Math.round((automatedActivities / totalActivities) * 100),
    avgDealsPerWeek: totals.deals,
    avgRevenuePerDeal: Math.round(totals.revenue / totals.deals),
  };
}

export function getDayActivities(day: number): DemoSimulationActivity[] {
  const simDay = demoSimulationDays.find(d => d.day === day);
  return simDay?.activities || [];
}
