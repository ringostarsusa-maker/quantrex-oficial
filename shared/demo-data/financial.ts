export interface DemoTransaction {
  id: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  paymentMethod?: string;
  contact?: string;
  status: 'completed' | 'pending' | 'overdue';
  invoiceId?: string;
}

export interface DemoInvoice {
  id: string;
  number: string;
  client: {
    name: string;
    company: string;
    email: string;
  };
  items: Array<{
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }>;
  subtotal: number;
  tax: number;
  total: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  dueDate: string;
  paidDate?: string;
  daysOverdue?: number;
}

export interface DemoFinancialMetrics {
  revenue: {
    current: number;
    previous: number;
    change: number;
    trend: number[];
  };
  expenses: {
    current: number;
    previous: number;
    change: number;
    trend: number[];
  };
  profit: {
    current: number;
    previous: number;
    margin: number;
  };
  cashFlow: {
    balance: number;
    inflow: number;
    outflow: number;
    runway: number;
  };
  receivables: {
    total: number;
    overdue: number;
    upcoming: number;
  };
}

function getRelativeDate(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
}

export const demoTransactions: DemoTransaction[] = [
  {
    id: 'tx-001',
    date: getRelativeDate(0),
    type: 'income',
    category: 'Vendas',
    description: 'Plano Enterprise - InnovaTech',
    amount: 45000,
    paymentMethod: 'Transferencia',
    contact: 'Carlos Rodrigues',
    status: 'completed',
    invoiceId: 'INV-2024-0091',
  },
  {
    id: 'tx-002',
    date: getRelativeDate(1),
    type: 'income',
    category: 'Vendas',
    description: 'Plano Pro - Construcoes MA',
    amount: 8500,
    paymentMethod: 'PIX',
    contact: 'Marcos Almeida',
    status: 'completed',
    invoiceId: 'INV-2024-0090',
  },
  {
    id: 'tx-003',
    date: getRelativeDate(2),
    type: 'expense',
    category: 'Infraestrutura',
    description: 'Servidores Cloud (AWS)',
    amount: 3200,
    paymentMethod: 'Cartao',
    status: 'completed',
  },
  {
    id: 'tx-004',
    date: getRelativeDate(3),
    type: 'expense',
    category: 'Marketing',
    description: 'Google Ads',
    amount: 5000,
    paymentMethod: 'Cartao',
    status: 'completed',
  },
  {
    id: 'tx-005',
    date: getRelativeDate(3),
    type: 'income',
    category: 'Vendas',
    description: 'Plano Starter - GrowthLab',
    amount: 2500,
    paymentMethod: 'Boleto',
    contact: 'Ana Costa',
    status: 'completed',
    invoiceId: 'INV-2024-0089',
  },
  {
    id: 'tx-006',
    date: getRelativeDate(5),
    type: 'expense',
    category: 'Folha',
    description: 'Salarios - Dezembro',
    amount: 85000,
    paymentMethod: 'Transferencia',
    status: 'completed',
  },
  {
    id: 'tx-007',
    date: getRelativeDate(7),
    type: 'income',
    category: 'Vendas',
    description: 'Plano Enterprise - TechCorp',
    amount: 35000,
    paymentMethod: 'Transferencia',
    contact: 'Maria Silva',
    status: 'pending',
    invoiceId: 'INV-2024-0088',
  },
  {
    id: 'tx-008',
    date: getRelativeDate(15),
    type: 'income',
    category: 'Vendas',
    description: 'Plano Pro - Digital Agency',
    amount: 12000,
    paymentMethod: 'PIX',
    contact: 'Luciana Ferreira',
    status: 'overdue',
    invoiceId: 'INV-2024-0085',
  },
];

export const demoInvoices: DemoInvoice[] = [
  {
    id: 'inv-001',
    number: 'INV-2024-0091',
    client: {
      name: 'Carlos Rodrigues',
      company: 'InnovaTech',
      email: 'carlos@innovatech.demo',
    },
    items: [
      { description: 'Plano Enterprise Anual', quantity: 1, unitPrice: 45000, total: 45000 },
    ],
    subtotal: 45000,
    tax: 0,
    total: 45000,
    status: 'paid',
    dueDate: getRelativeDate(-5),
    paidDate: getRelativeDate(0),
  },
  {
    id: 'inv-002',
    number: 'INV-2024-0090',
    client: {
      name: 'Marcos Almeida',
      company: 'Construcoes MA',
      email: 'marcos@construcoesma.demo',
    },
    items: [
      { description: 'Plano Pro Mensal', quantity: 1, unitPrice: 8500, total: 8500 },
    ],
    subtotal: 8500,
    tax: 0,
    total: 8500,
    status: 'paid',
    dueDate: getRelativeDate(-3),
    paidDate: getRelativeDate(1),
  },
  {
    id: 'inv-003',
    number: 'INV-2024-0088',
    client: {
      name: 'Maria Silva',
      company: 'TechCorp',
      email: 'maria@techcorp.demo',
    },
    items: [
      { description: 'Plano Enterprise Mensal', quantity: 1, unitPrice: 35000, total: 35000 },
    ],
    subtotal: 35000,
    tax: 0,
    total: 35000,
    status: 'pending',
    dueDate: getRelativeDate(3),
  },
  {
    id: 'inv-004',
    number: 'INV-2024-0085',
    client: {
      name: 'Luciana Ferreira',
      company: 'Digital Agency',
      email: 'luciana@digitalagency.demo',
    },
    items: [
      { description: 'Plano Pro Trimestral', quantity: 1, unitPrice: 12000, total: 12000 },
    ],
    subtotal: 12000,
    tax: 0,
    total: 12000,
    status: 'overdue',
    dueDate: getRelativeDate(10),
    daysOverdue: 10,
  },
];

export const demoFinancialMetrics: DemoFinancialMetrics = {
  revenue: {
    current: 285000,
    previous: 248000,
    change: 14.9,
    trend: [180000, 195000, 210000, 235000, 248000, 285000],
  },
  expenses: {
    current: 145000,
    previous: 132000,
    change: 9.8,
    trend: [110000, 118000, 125000, 128000, 132000, 145000],
  },
  profit: {
    current: 140000,
    previous: 116000,
    margin: 49.1,
  },
  cashFlow: {
    balance: 520000,
    inflow: 285000,
    outflow: 145000,
    runway: 12,
  },
  receivables: {
    total: 47000,
    overdue: 12000,
    upcoming: 35000,
  },
};

export function getTransactionsByType(type: 'income' | 'expense'): DemoTransaction[] {
  return demoTransactions.filter(t => t.type === type);
}

export function getOverdueInvoices(): DemoInvoice[] {
  return demoInvoices.filter(i => i.status === 'overdue');
}

export function getPendingInvoices(): DemoInvoice[] {
  return demoInvoices.filter(i => i.status === 'pending');
}

export function getFinancialSummary() {
  const income = demoTransactions.filter(t => t.type === 'income' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = demoTransactions.filter(t => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  
  return {
    totalIncome: income,
    totalExpenses: expenses,
    netProfit: income - expenses,
    profitMargin: ((income - expenses) / income * 100).toFixed(1),
    pendingReceivables: demoTransactions.filter(t => t.type === 'income' && t.status !== 'completed')
      .reduce((sum, t) => sum + t.amount, 0),
    overdueAmount: demoTransactions.filter(t => t.status === 'overdue')
      .reduce((sum, t) => sum + t.amount, 0),
  };
}
