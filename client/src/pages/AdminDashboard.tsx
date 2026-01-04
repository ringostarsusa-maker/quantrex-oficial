/**
 * Admin Dashboard - Gerenciar clientes, métricas e billing
 * Página protegida apenas para administradores
 */

import { useState, useEffect } from 'react';
import { Users, TrendingUp, DollarSign, AlertCircle, Search, Filter, MoreVertical, Eye, EyeOff, Trash2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';

interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'inactive' | 'suspended';
  chats: number;
  leads: number;
  revenue: number;
  createdAt: string;
  lastActive: string;
}

interface AdminStats {
  totalClients: number;
  activeClients: number;
  totalChats: number;
  totalLeads: number;
  totalRevenue: number;
  mrrRevenue: number;
  churnRate: number;
}

export default function AdminDashboard() {
  const [clients, setClients] = useState<Client[]>([]);
  const [stats, setStats] = useState<AdminStats>({
    totalClients: 0,
    activeClients: 0,
    totalChats: 0,
    totalLeads: 0,
    totalRevenue: 0,
    mrrRevenue: 0,
    churnRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlan, setFilterPlan] = useState<'all' | 'free' | 'pro' | 'enterprise'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      // Simular dados (em produção, buscar da API)
      const mockClients: Client[] = [
        {
          id: '1',
          name: 'João Silva',
          email: 'joao@empresa1.com',
          company: 'Empresa A',
          plan: 'pro',
          status: 'active',
          chats: 342,
          leads: 87,
          revenue: 2450,
          createdAt: '2025-01-01',
          lastActive: '2025-01-30',
        },
        {
          id: '2',
          name: 'Maria Santos',
          email: 'maria@empresa2.com',
          company: 'Empresa B',
          plan: 'free',
          status: 'active',
          chats: 45,
          leads: 12,
          revenue: 0,
          createdAt: '2025-01-15',
          lastActive: '2025-01-29',
        },
        {
          id: '3',
          name: 'Carlos Oliveira',
          email: 'carlos@empresa3.com',
          company: 'Empresa C',
          plan: 'enterprise',
          status: 'active',
          chats: 1200,
          leads: 300,
          revenue: 5000,
          createdAt: '2024-12-01',
          lastActive: '2025-01-30',
        },
      ];

      setClients(mockClients);
      setStats({
        totalClients: mockClients.length,
        activeClients: mockClients.filter(c => c.status === 'active').length,
        totalChats: mockClients.reduce((sum, c) => sum + c.chats, 0),
        totalLeads: mockClients.reduce((sum, c) => sum + c.leads, 0),
        totalRevenue: mockClients.reduce((sum, c) => sum + c.revenue, 0),
        mrrRevenue: 7450,
        churnRate: 0,
      });
    } catch (error) {
      toast.error('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.company.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPlan = filterPlan === 'all' || client.plan === filterPlan;
    const matchesStatus = filterStatus === 'all' || client.status === filterStatus;
    
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const handleSuspendClient = (clientId: string) => {
    toast.success('Cliente suspenso');
    // Implementar lógica de suspensão
  };

  const handleDeleteClient = (clientId: string) => {
    if (confirm('Tem certeza que deseja deletar este cliente?')) {
      toast.success('Cliente deletado');
      // Implementar lógica de deleção
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'inactive':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'suspended':
        return 'bg-red-500/20 text-red-300 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'free':
        return 'bg-blue-500/20 text-blue-300';
      case 'pro':
        return 'bg-cyan-500/20 text-cyan-300';
      case 'enterprise':
        return 'bg-purple-500/20 text-purple-300';
      default:
        return 'bg-gray-500/20 text-gray-300';
    }
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-20 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Gerenciar clientes, métricas e billing</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-6 h-6 text-cyan-400" />
                <span className="text-sm font-medium text-green-400">+2</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Total de Clientes</p>
              <p className="text-3xl font-bold text-foreground">{stats.totalClients}</p>
              <p className="text-xs text-muted-foreground mt-2">{stats.activeClients} ativos</p>
            </div>

            <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
                <span className="text-sm font-medium text-green-400">+15%</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Total de Chats</p>
              <p className="text-3xl font-bold text-foreground">{stats.totalChats}</p>
              <p className="text-xs text-muted-foreground mt-2">{stats.totalLeads} leads</p>
            </div>

            <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
              <div className="flex items-center justify-between mb-4">
                <DollarSign className="w-6 h-6 text-cyan-400" />
                <span className="text-sm font-medium text-green-400">+8%</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Receita Total</p>
              <p className="text-3xl font-bold text-foreground">${stats.totalRevenue}</p>
              <p className="text-xs text-muted-foreground mt-2">MRR: ${stats.mrrRevenue}</p>
            </div>

            <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
              <div className="flex items-center justify-between mb-4">
                <AlertCircle className="w-6 h-6 text-cyan-400" />
                <span className="text-sm font-medium text-green-400">0%</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">Churn Rate</p>
              <p className="text-3xl font-bold text-foreground">{stats.churnRate}%</p>
              <p className="text-xs text-muted-foreground mt-2">Nenhuma saída</p>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-8 p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                />
              </div>

              <select
                value={filterPlan}
                onChange={(e) => setFilterPlan(e.target.value as any)}
                className="px-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground focus:outline-none focus:border-cyan-500"
              >
                <option value="all">Todos os Planos</option>
                <option value="free">Free</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground focus:outline-none focus:border-cyan-500"
              >
                <option value="all">Todos os Status</option>
                <option value="active">Ativo</option>
                <option value="inactive">Inativo</option>
                <option value="suspended">Suspenso</option>
              </select>

              <button className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                <Filter className="w-5 h-5" />
                Exportar
              </button>
            </div>
          </div>

          {/* Clients Table */}
          <div className="rounded-lg border border-muted-foreground/10 bg-muted/30 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-muted-foreground/10 bg-muted/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Cliente</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Plano</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Chats</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Leads</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Receita</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Último Acesso</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map((client) => (
                    <tr key={client.id} className="border-b border-muted-foreground/10 hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-foreground">{client.name}</p>
                          <p className="text-sm text-muted-foreground">{client.email}</p>
                          <p className="text-xs text-muted-foreground">{client.company}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPlanColor(client.plan)}`}>
                          {client.plan.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(client.status)}`}>
                          {client.status === 'active' ? 'Ativo' : client.status === 'inactive' ? 'Inativo' : 'Suspenso'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground font-medium">{client.chats}</td>
                      <td className="px-6 py-4 text-foreground font-medium">{client.leads}</td>
                      <td className="px-6 py-4 text-foreground font-medium">${client.revenue}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{client.lastActive}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toast.info('Visualizar detalhes')}
                            className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleSuspendClient(client.id)}
                            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-muted-foreground hover:text-red-400"
                          >
                            <EyeOff className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClient(client.id)}
                            className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-muted-foreground hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Empty State */}
          {filteredClients.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">Nenhum cliente encontrado</p>
              <button className="px-6 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors">
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
