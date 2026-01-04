export * from './contacts';
export * from './emails';
export * from './calendar';
export * from './metrics';

export interface DemoCompany {
  name: string;
  email: string;
  domain: string;
}

export const DEMO_COMPANY: DemoCompany = {
  name: 'Empresa Demo',
  email: 'demo@quantrex.ai',
  domain: 'quantrex.ai',
};

export const DEMO_USER = {
  id: 'demo-user-001',
  name: 'Usuario Demo',
  email: 'demo@quantrex.ai',
  role: 'admin',
  avatar: null,
};

export const DEMO_INTEGRATIONS = {
  googleSheets: {
    connected: true,
    email: 'demo@quantrex.ai',
    spreadsheets: [
      { id: 'demo-sheet-1', name: 'Pipeline de Vendas', lastSync: '2024-01-15T10:00:00' },
      { id: 'demo-sheet-2', name: 'Leads Qualificados', lastSync: '2024-01-15T09:30:00' },
      { id: 'demo-sheet-3', name: 'Relatorio Mensal', lastSync: '2024-01-14T18:00:00' },
    ],
  },
  gmail: {
    connected: true,
    email: 'demo@quantrex.ai',
    unreadCount: 3,
  },
  googleCalendar: {
    connected: true,
    email: 'demo@quantrex.ai',
    calendars: [
      { id: 'demo-cal-1', name: 'Reunioes de Vendas', color: '#3B82F6' },
      { id: 'demo-cal-2', name: 'Demos', color: '#10B981' },
    ],
  },
  crm: {
    connected: true,
    type: 'hubspot',
    contactCount: 8,
    dealCount: 5,
    pipelineValue: 443000,
  },
  whatsapp: {
    connected: true,
    phone: '+55 11 99999-9999',
    businessName: 'Quantrex Demo',
    messagesSent: 156,
    messagesReceived: 89,
  },
  stripe: {
    connected: true,
    testMode: true,
    mrr: 28500,
    customers: 47,
  },
  socialMedia: {
    facebook: { connected: true, pageName: 'Quantrex Demo', followers: 12500 },
    instagram: { connected: true, handle: '@quantrex_demo', followers: 8200 },
    linkedin: { connected: true, companyPage: 'Quantrex Demo', followers: 3400 },
  },
};

export const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'lead',
    title: 'Novo lead qualificado',
    message: 'Ana Beatriz Costa da GrowthLab baixou o ebook.',
    time: '5 min atras',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'meeting',
    title: 'Reuniao em 30 minutos',
    message: 'Demo - InnovaTech Brasil com Carlos Rodrigues.',
    time: '30 min',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'payment',
    title: 'Pagamento recebido',
    message: 'RetailMaster pagou R$ 7.667,00 (mensalidade).',
    time: '1 hora atras',
    read: true,
  },
  {
    id: 'notif-4',
    type: 'alert',
    title: 'Integracao requer atencao',
    message: 'Token do HubSpot expira em 3 dias.',
    time: '2 horas atras',
    read: true,
  },
];

export const DEMO_CALL_SCENARIOS = [
  {
    id: 'call-1',
    type: 'sales',
    contact: 'Carlos Rodrigues - InnovaTech',
    scenario: 'Follow-up pos-demo',
    script: [
      'Ola Carlos, aqui e da Quantrex. Tudo bem?',
      'Estou ligando para saber o que achou da nossa demonstracao.',
      'Vi que voce mencionou interesse no modulo de automacao. Posso explicar melhor?',
    ],
    expectedResponses: ['Positivo - Agendar fechamento', 'Precisa mais tempo', 'Comparando concorrentes'],
  },
  {
    id: 'call-2',
    type: 'collection',
    contact: 'Pedro Almeida - StartupHub',
    scenario: 'Cobranca amigavel',
    script: [
      'Ola Pedro, aqui e do financeiro da Quantrex.',
      'Notei que a fatura deste mes ainda esta em aberto.',
      'Gostaria de verificar se houve algum problema com o pagamento.',
    ],
    expectedResponses: ['Vai pagar hoje', 'Pede prazo', 'Problema financeiro'],
  },
  {
    id: 'call-3',
    type: 'support',
    contact: 'Maria Silva - TechCorp',
    scenario: 'Suporte tecnico',
    script: [
      'Ola Maria, aqui e o suporte da Quantrex.',
      'Recebi seu chamado sobre a integracao com Salesforce.',
      'Vou te ajudar a resolver isso agora mesmo.',
    ],
    expectedResponses: ['Problema resolvido', 'Precisa escalar', 'Agendar visita tecnica'],
  },
];
