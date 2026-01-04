export interface DemoEmail {
  id: string;
  from: { name: string; email: string };
  to: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
  starred: boolean;
  folder: 'inbox' | 'sent' | 'drafts' | 'spam';
  labels: string[];
  attachments?: { name: string; size: string }[];
}

export const demoEmails: DemoEmail[] = [
  {
    id: 'demo-email-1',
    from: { name: 'Carlos Rodrigues', email: 'carlos@innovatech.demo' },
    to: 'voce@quantrex.ai',
    subject: 'Re: Proposta Comercial - InnovaTech',
    preview: 'Boa tarde! Analisei a proposta e gostaria de agendar uma reuniao para...',
    body: `Boa tarde!

Analisei a proposta que voce enviou e estou muito interessado. Gostaria de agendar uma reuniao para discutir os detalhes da implementacao.

Temos disponibilidade na proxima terca ou quarta-feira, periodo da manha. O que funciona melhor para voce?

Atenciosamente,
Carlos Rodrigues
CEO - InnovaTech Brasil`,
    date: '2024-01-15T14:30:00',
    read: false,
    starred: true,
    folder: 'inbox',
    labels: ['prospect', 'high-priority'],
    attachments: [{ name: 'Proposta_InnovaTech.pdf', size: '2.3 MB' }],
  },
  {
    id: 'demo-email-2',
    from: { name: 'Maria Silva', email: 'maria.silva@techcorp.demo' },
    to: 'voce@quantrex.ai',
    subject: 'Duvida sobre integracao com Salesforce',
    preview: 'Oi! Estamos tendo um pequeno problema com a sincronizacao de dados...',
    body: `Oi!

Estamos tendo um pequeno problema com a sincronizacao de dados entre a Quantrex e nosso Salesforce. Os leads nao estao aparecendo automaticamente.

Podem verificar?

Obrigada,
Maria`,
    date: '2024-01-15T11:20:00',
    read: true,
    starred: false,
    folder: 'inbox',
    labels: ['suporte', 'cliente'],
  },
  {
    id: 'demo-email-3',
    from: { name: 'LinkedIn', email: 'notifications@linkedin.demo' },
    to: 'voce@quantrex.ai',
    subject: 'Juliana Mendes visualizou seu perfil',
    preview: 'Juliana Mendes, Gerente de Operacoes na E-commerce Plus, visualizou...',
    body: `Juliana Mendes, Gerente de Operacoes na E-commerce Plus, visualizou seu perfil.

Veja como voces estao conectados e comece uma conversa.`,
    date: '2024-01-15T09:45:00',
    read: false,
    starred: false,
    folder: 'inbox',
    labels: ['social', 'lead'],
  },
  {
    id: 'demo-email-4',
    from: { name: 'Sistema Quantrex', email: 'alertas@quantrex.ai' },
    to: 'voce@quantrex.ai',
    subject: 'Alerta: Meta de leads atingida!',
    preview: 'Parabens! Voce atingiu 104% da meta de leads deste mes...',
    body: `Parabens!

Voce atingiu 104% da meta de leads deste mes. Aqui estao os destaques:

- Total de leads: 520 (meta: 500)
- Taxa de conversao: 6.8%
- Melhor fonte: LinkedIn Ads

Continue assim!

Equipe Quantrex`,
    date: '2024-01-14T18:00:00',
    read: true,
    starred: true,
    folder: 'inbox',
    labels: ['sistema', 'metricas'],
  },
  {
    id: 'demo-email-5',
    from: { name: 'Ana Beatriz Costa', email: 'ana.costa@growthlab.demo' },
    to: 'voce@quantrex.ai',
    subject: 'Ebook muito bom!',
    preview: 'Oi! Acabei de ler o ebook sobre automacao de marketing e adorei...',
    body: `Oi!

Acabei de ler o ebook sobre automacao de marketing e adorei os insights. Estamos passando por uma reestruturacao aqui na GrowthLab e acho que a Quantrex pode nos ajudar.

Podemos conversar?

Ana Beatriz`,
    date: '2024-01-14T15:30:00',
    read: true,
    starred: false,
    folder: 'inbox',
    labels: ['lead', 'inbound'],
  },
  {
    id: 'demo-email-6',
    from: { name: 'Voce', email: 'voce@quantrex.ai' },
    to: 'carlos@innovatech.demo',
    subject: 'Proposta Comercial - InnovaTech',
    preview: 'Prezado Carlos, conforme conversamos, segue em anexo nossa proposta...',
    body: `Prezado Carlos,

Conforme conversamos, segue em anexo nossa proposta comercial personalizada para a InnovaTech.

Principais pontos:
- Plano Enterprise com suporte dedicado
- Integracao completa com seus sistemas atuais
- Treinamento para toda a equipe
- ROI estimado em 3 meses

Fico no aguardo do seu feedback.

Atenciosamente`,
    date: '2024-01-13T16:00:00',
    read: true,
    starred: false,
    folder: 'sent',
    labels: ['proposta', 'enterprise'],
    attachments: [{ name: 'Proposta_InnovaTech.pdf', size: '2.3 MB' }],
  },
];

export const demoEmailStats = {
  unread: demoEmails.filter(e => !e.read && e.folder === 'inbox').length,
  starred: demoEmails.filter(e => e.starred).length,
  inbox: demoEmails.filter(e => e.folder === 'inbox').length,
  sent: demoEmails.filter(e => e.folder === 'sent').length,
};
