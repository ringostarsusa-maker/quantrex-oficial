export interface DemoContact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  status: 'lead' | 'prospect' | 'customer' | 'churned';
  value: number;
  lastContact: string;
  nextFollowUp: string;
  notes: string;
  source: string;
  tags: string[];
  avatar?: string;
}

export const demoContacts: DemoContact[] = [
  {
    id: 'demo-contact-1',
    name: 'Maria Silva',
    email: 'maria.silva@techcorp.demo',
    phone: '+55 11 99999-0001',
    company: 'TechCorp Solutions',
    role: 'Diretora de Marketing',
    status: 'customer',
    value: 45000,
    lastContact: '2024-01-15',
    nextFollowUp: '2024-01-22',
    notes: 'Cliente desde 2023. Interessada em expandir para novos mercados.',
    source: 'LinkedIn',
    tags: ['enterprise', 'marketing', 'upsell'],
  },
  {
    id: 'demo-contact-2',
    name: 'Carlos Rodrigues',
    email: 'carlos@innovatech.demo',
    phone: '+55 11 99999-0002',
    company: 'InnovaTech Brasil',
    role: 'CEO',
    status: 'prospect',
    value: 120000,
    lastContact: '2024-01-14',
    nextFollowUp: '2024-01-18',
    notes: 'Demonstracao agendada. Alto potencial de conversao.',
    source: 'Referral',
    tags: ['enterprise', 'high-value', 'demo-scheduled'],
  },
  {
    id: 'demo-contact-3',
    name: 'Ana Beatriz Costa',
    email: 'ana.costa@growthlab.demo',
    phone: '+55 21 99999-0003',
    company: 'GrowthLab Ventures',
    role: 'Head de Vendas',
    status: 'lead',
    value: 35000,
    lastContact: '2024-01-12',
    nextFollowUp: '2024-01-16',
    notes: 'Baixou nosso ebook. Engajada com emails.',
    source: 'Content Marketing',
    tags: ['mid-market', 'sales', 'nurturing'],
  },
  {
    id: 'demo-contact-4',
    name: 'Roberto Fernandes',
    email: 'roberto@scaleupconsulting.demo',
    phone: '+55 11 99999-0004',
    company: 'ScaleUp Consulting',
    role: 'Partner',
    status: 'customer',
    value: 78000,
    lastContact: '2024-01-10',
    nextFollowUp: '2024-01-20',
    notes: 'Renovacao em marco. Muito satisfeito com resultados.',
    source: 'Event',
    tags: ['consulting', 'renewal', 'advocate'],
  },
  {
    id: 'demo-contact-5',
    name: 'Juliana Mendes',
    email: 'juliana@ecommerceplus.demo',
    phone: '+55 31 99999-0005',
    company: 'E-commerce Plus',
    role: 'Gerente de Operacoes',
    status: 'prospect',
    value: 55000,
    lastContact: '2024-01-13',
    nextFollowUp: '2024-01-17',
    notes: 'Comparando com concorrentes. Precisa de case study.',
    source: 'Google Ads',
    tags: ['ecommerce', 'comparison', 'case-study'],
  },
  {
    id: 'demo-contact-6',
    name: 'Pedro Almeida',
    email: 'pedro@startuphub.demo',
    phone: '+55 11 99999-0006',
    company: 'StartupHub',
    role: 'Fundador',
    status: 'lead',
    value: 18000,
    lastContact: '2024-01-11',
    nextFollowUp: '2024-01-19',
    notes: 'Startup em crescimento. Budget limitado por ora.',
    source: 'Organic',
    tags: ['startup', 'growth', 'budget-sensitive'],
  },
  {
    id: 'demo-contact-7',
    name: 'Fernanda Lima',
    email: 'fernanda@retailmaster.demo',
    phone: '+55 41 99999-0007',
    company: 'RetailMaster',
    role: 'Diretora Comercial',
    status: 'customer',
    value: 92000,
    lastContact: '2024-01-09',
    nextFollowUp: '2024-01-23',
    notes: 'Expansao para 3 novas lojas. Potencial de upsell.',
    source: 'Partner Referral',
    tags: ['retail', 'expansion', 'enterprise'],
  },
  {
    id: 'demo-contact-8',
    name: 'Lucas Santos',
    email: 'lucas@fintechbr.demo',
    phone: '+55 11 99999-0008',
    company: 'Fintech BR',
    role: 'CTO',
    status: 'churned',
    value: 0,
    lastContact: '2023-12-15',
    nextFollowUp: '2024-02-01',
    notes: 'Cancelou em dezembro. Motivo: reducao de custos. Tentar reativar.',
    source: 'Cold Outreach',
    tags: ['fintech', 'churned', 'winback'],
  },
];

export const demoContactStats = {
  total: demoContacts.length,
  leads: demoContacts.filter(c => c.status === 'lead').length,
  prospects: demoContacts.filter(c => c.status === 'prospect').length,
  customers: demoContacts.filter(c => c.status === 'customer').length,
  churned: demoContacts.filter(c => c.status === 'churned').length,
  totalValue: demoContacts.reduce((sum, c) => sum + c.value, 0),
  avgValue: Math.round(demoContacts.reduce((sum, c) => sum + c.value, 0) / demoContacts.filter(c => c.value > 0).length),
};
