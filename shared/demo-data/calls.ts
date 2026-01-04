export interface DemoCall {
  id: string;
  type: 'inbound' | 'outbound';
  direction: 'incoming' | 'outgoing';
  status: 'completed' | 'missed' | 'voicemail' | 'in_progress';
  contact: {
    name: string;
    phone: string;
    company?: string;
  };
  timestamp: string;
  duration: number;
  outcome: 'demo_scheduled' | 'payment_received' | 'follow_up' | 'no_answer' | 'callback_requested' | 'deal_closed' | 'support_resolved';
  hasRecording: boolean;
  hasTranscript: boolean;
  sentiment: 'positive' | 'neutral' | 'negative';
  summary?: string;
  transcriptHighlights?: string[];
  value?: number;
}

function getRelativeTimestamp(hoursAgo: number): string {
  const now = new Date();
  now.setHours(now.getHours() - hoursAgo);
  return now.toISOString();
}

export const demoCalls: DemoCall[] = [
  {
    id: 'call-001',
    type: 'inbound',
    direction: 'incoming',
    status: 'completed',
    contact: {
      name: 'Ricardo Mendes',
      phone: '+55 11 99876-5432',
      company: 'Industrias Mendes',
    },
    timestamp: getRelativeTimestamp(0.5),
    duration: 272,
    outcome: 'demo_scheduled',
    hasRecording: true,
    hasTranscript: true,
    sentiment: 'positive',
    summary: 'Cliente interessado em automacao de vendas. Agendou demo para amanha as 14h.',
    transcriptHighlights: [
      'Oliver: Ola, aqui e a Quantrex, Oliver falando. Como posso ajudar?',
      'Cliente: Gostaria de saber mais sobre a plataforma de automacao.',
      'Oliver: Claro! Posso agendar uma demonstracao personalizada para voce.',
      'Cliente: Pode ser amanha a tarde?',
      'Oliver: Perfeito, agendei para amanha as 14h. Enviarei confirmacao por email.',
    ],
  },
  {
    id: 'call-002',
    type: 'outbound',
    direction: 'outgoing',
    status: 'completed',
    contact: {
      name: 'Ana Costa',
      phone: '+55 21 98765-4321',
      company: 'GrowthLab',
    },
    timestamp: getRelativeTimestamp(2),
    duration: 375,
    outcome: 'follow_up',
    hasRecording: true,
    hasTranscript: true,
    sentiment: 'positive',
    summary: 'Follow-up de proposta enviada. Cliente precisa alinhar com diretoria, retorno em 3 dias.',
    transcriptHighlights: [
      'Oliver: Ola Ana, aqui e Oliver da Quantrex. Liguei para saber sobre a proposta.',
      'Ana: Ola Oliver! Estamos analisando internamente.',
      'Oliver: Posso ajudar com alguma duvida tecnica ou comercial?',
      'Ana: Na verdade, o preco esta bom. So preciso alinhar com a diretoria.',
      'Oliver: Entendo. Posso retornar em 3 dias para saber o resultado?',
    ],
  },
  {
    id: 'call-003',
    type: 'outbound',
    direction: 'outgoing',
    status: 'completed',
    contact: {
      name: 'Marcos Almeida',
      phone: '+55 31 97654-3210',
      company: 'Construcoes MA',
    },
    timestamp: getRelativeTimestamp(4),
    duration: 525,
    outcome: 'payment_received',
    hasRecording: true,
    hasTranscript: true,
    sentiment: 'positive',
    summary: 'Ligacao de cobranca bem-sucedida. Cliente pagou R$ 8.500 via PIX durante a ligacao.',
    transcriptHighlights: [
      'Oliver: Ola Marcos, aqui e Oliver da Quantrex. Liguei sobre a fatura em aberto.',
      'Marcos: Oi Oliver, desculpa o atraso. Tivemos um problema de fluxo de caixa.',
      'Oliver: Entendo. Posso oferecer um parcelamento se ajudar.',
      'Marcos: Na verdade, ja consegui resolver. Posso pagar agora via PIX.',
      'Oliver: Otimo! Vou gerar o codigo PIX atualizado para voce.',
    ],
    value: 8500,
  },
  {
    id: 'call-004',
    type: 'inbound',
    direction: 'incoming',
    status: 'completed',
    contact: {
      name: 'Juliana Ferreira',
      phone: '+55 11 96543-2109',
      company: 'E-commerce Plus',
    },
    timestamp: getRelativeTimestamp(6),
    duration: 198,
    outcome: 'support_resolved',
    hasRecording: true,
    hasTranscript: true,
    sentiment: 'neutral',
    summary: 'Suporte tecnico - Cliente tinha duvida sobre integracao com Shopify. Resolvido.',
    transcriptHighlights: [
      'Oliver: Ola, suporte Quantrex, Oliver falando.',
      'Juliana: Preciso de ajuda com a integracao do Shopify.',
      'Oliver: Claro! Qual erro esta aparecendo?',
      'Juliana: Diz que as credenciais estao invalidas.',
      'Oliver: Isso acontece quando o token expira. Vou te guiar para renovar.',
    ],
  },
  {
    id: 'call-005',
    type: 'outbound',
    direction: 'outgoing',
    status: 'completed',
    contact: {
      name: 'Carlos Rodrigues',
      phone: '+55 21 95432-1098',
      company: 'InnovaTech',
    },
    timestamp: getRelativeTimestamp(8),
    duration: 612,
    outcome: 'deal_closed',
    hasRecording: true,
    hasTranscript: true,
    sentiment: 'positive',
    summary: 'Fechamento de venda! Plano Enterprise aprovado. Valor: R$ 45.000/ano.',
    transcriptHighlights: [
      'Oliver: Carlos, bom dia! Liguei para finalizar nossa negociacao.',
      'Carlos: Oliver! Boa noticia - a diretoria aprovou o projeto.',
      'Oliver: Excelente! Posso enviar o contrato agora mesmo.',
      'Carlos: Por favor. Queremos comecar o onboarding na proxima semana.',
      'Oliver: Perfeito! Vou agendar o kickoff para segunda-feira.',
    ],
    value: 45000,
  },
  {
    id: 'call-006',
    type: 'inbound',
    direction: 'incoming',
    status: 'missed',
    contact: {
      name: 'Numero Desconhecido',
      phone: '+55 11 99999-0000',
    },
    timestamp: getRelativeTimestamp(10),
    duration: 0,
    outcome: 'no_answer',
    hasRecording: false,
    hasTranscript: false,
    sentiment: 'neutral',
    summary: 'Chamada perdida. Retorno automatico agendado.',
  },
];

export function getCallsWithRecordings(): DemoCall[] {
  return demoCalls.filter(c => c.hasRecording);
}

export function getCallsByOutcome(outcome: DemoCall['outcome']): DemoCall[] {
  return demoCalls.filter(c => c.outcome === outcome);
}

export function getRecentCalls(count: number = 5): DemoCall[] {
  return demoCalls.slice(0, count);
}

export function getCallStats() {
  const total = demoCalls.length;
  const completed = demoCalls.filter(c => c.status === 'completed').length;
  const withRecording = demoCalls.filter(c => c.hasRecording).length;
  const totalDuration = demoCalls.reduce((sum, c) => sum + c.duration, 0);
  const totalValue = demoCalls.filter(c => c.value).reduce((sum, c) => sum + (c.value || 0), 0);
  
  return {
    total,
    completed,
    missed: total - completed,
    withRecording,
    averageDuration: Math.round(totalDuration / completed),
    totalValue,
    successRate: Math.round((completed / total) * 100),
  };
}
