import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Users, TrendingUp, Target, CheckCircle2, AlertCircle, Search, Filter, Plus, Download } from 'lucide-react';
import { leadsService } from '@/lib/supabase-client';
import { useDemoMode } from '@/contexts/DemoModeContext';
import { demoContacts } from '../../../shared/demo-data/contacts';

interface Lead {
  id: string;
  email: string;
  name: string;
  company: string;
  industry: string;
  pain_points: string;
  time_wasted: number;
  money_lost: number;
  employee_count: number;
  want_reduce_headcount: boolean;
  main_challenge: string;
  score: number;
  priority: 'low' | 'medium' | 'high' | 'hot';
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  source: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export default function AdminLeads() {
  const { isDemoMode } = useDemoMode();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingNotes, setEditingNotes] = useState('');
  const [editingStatus, setEditingStatus] = useState<string>('');

  // Carregar leads
  useEffect(() => {
    loadLeads();
  }, [isDemoMode]);

  // Filtrar leads
  useEffect(() => {
    let filtered = leads;

    if (searchTerm) {
      filtered = filtered.filter(
        lead =>
          lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          lead.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(lead => lead.priority === priorityFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(lead => lead.status === statusFilter);
    }

    setFilteredLeads(filtered);
  }, [leads, searchTerm, priorityFilter, statusFilter]);

  async function loadLeads() {
    try {
      setLoading(true);
      
      if (isDemoMode) {
        const demoLeads: Lead[] = demoContacts.map((contact, index) => ({
          id: contact.id,
          email: contact.email,
          name: contact.name,
          company: contact.company,
          industry: 'technology',
          pain_points: contact.notes,
          time_wasted: Math.floor(Math.random() * 20) + 5,
          money_lost: Math.floor(contact.value * 0.1),
          employee_count: Math.floor(Math.random() * 100) + 10,
          want_reduce_headcount: index % 2 === 0,
          main_challenge: contact.notes.split('.')[0],
          score: Math.floor(Math.random() * 40) + 60,
          priority: (['low', 'medium', 'high', 'hot'] as const)[index % 4],
          status: contact.status === 'customer' ? 'converted' as const : 
                  contact.status === 'prospect' ? 'qualified' as const : 
                  contact.status === 'churned' ? 'contacted' as const : 'new' as const,
          source: contact.source,
          notes: contact.notes,
          created_at: contact.lastContact,
          updated_at: new Date().toISOString(),
        }));
        setLeads(demoLeads);
        return;
      }
      
      const data = await leadsService.listLeads({ limit: 100 });
      setLeads(data);
    } catch (error) {
      console.error('Error loading leads:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateLead() {
    if (!selectedLead) return;

    try {
      if (isDemoMode) {
        const updatedLead: Lead = {
          ...selectedLead,
          status: (editingStatus || selectedLead.status) as Lead['status'],
          notes: editingNotes || selectedLead.notes,
          updated_at: new Date().toISOString(),
        };
        setLeads(leads.map(l => (l.id === updatedLead.id ? updatedLead : l)));
        setIsModalOpen(false);
        setSelectedLead(null);
        return;
      }
      
      const updatedLead = await leadsService.updateLead(selectedLead.id, {
        status: editingStatus || selectedLead.status,
        notes: editingNotes || selectedLead.notes,
      });

      setLeads(leads.map(l => (l.id === updatedLead.id ? updatedLead : l)));
      setIsModalOpen(false);
      setSelectedLead(null);
    } catch (error) {
      console.error('Error updating lead:', error);
    }
  }

  function openLeadModal(lead: Lead) {
    setSelectedLead(lead);
    setEditingNotes(lead.notes);
    setEditingStatus(lead.status);
    setIsModalOpen(true);
  }

  // Exportar em CSV
  function exportCSV() {
    if (isDemoMode) {
      alert('Exportação desabilitada no modo demo. Conecte seus dados para exportar.');
      return;
    }
    const params = new URLSearchParams();
    if (priorityFilter !== 'all') params.append('priority', priorityFilter);
    if (statusFilter !== 'all') params.append('status', statusFilter);
    if (searchTerm) params.append('searchTerm', searchTerm);
    window.location.href = `/api/export/leads/csv?${params.toString()}`;
  }

  // Exportar em PDF
  function exportPDF() {
    if (isDemoMode) {
      alert('Exportação desabilitada no modo demo. Conecte seus dados para exportar.');
      return;
    }
    const params = new URLSearchParams();
    if (priorityFilter !== 'all') params.append('priority', priorityFilter);
    if (statusFilter !== 'all') params.append('status', statusFilter);
    if (searchTerm) params.append('searchTerm', searchTerm);
    window.location.href = `/api/export/leads/pdf?${params.toString()}`;
  }

  // Estatísticas
  const stats = {
    total: leads.length,
    hot: leads.filter(l => l.priority === 'hot').length,
    qualified: leads.filter(l => l.status === 'qualified').length,
    converted: leads.filter(l => l.status === 'converted').length,
  };

  // Cores para badges
  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-orange-100 text-orange-800',
    hot: 'bg-red-100 text-red-800',
  };

  const statusColors = {
    new: 'bg-slate-100 text-slate-800',
    contacted: 'bg-cyan-100 text-cyan-800',
    qualified: 'bg-green-100 text-green-800',
    converted: 'bg-emerald-100 text-emerald-800',
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Visualize e gerencie todos os leads capturados</p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">Leads capturados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Prioridade Alta</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.hot}</div>
              <p className="text-xs text-muted-foreground">Leads HOT</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Qualificados</CardTitle>
              <Target className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.qualified}</div>
              <p className="text-xs text-muted-foreground">Leads qualificados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Convertidos</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.converted}</div>
              <p className="text-xs text-muted-foreground">Clientes</p>
            </CardContent>
          </Card>
        </div>

        {/* Exportar */}
        <div className="flex gap-2 justify-end">
          <Button onClick={exportCSV} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exportar CSV
          </Button>
          <Button onClick={exportPDF} variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exportar PDF
          </Button>
        </div>

        {/* Filtros */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome, email ou empresa..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrar por prioridade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as prioridades</SelectItem>
                  <SelectItem value="hot">🔥 HOT</SelectItem>
                  <SelectItem value="high">🔴 Alta</SelectItem>
                  <SelectItem value="medium">🟠 Média</SelectItem>
                  <SelectItem value="low">🟢 Baixa</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrar por status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="new">✨ Novo</SelectItem>
                  <SelectItem value="contacted">📞 Contatado</SelectItem>
                  <SelectItem value="qualified">✅ Qualificado</SelectItem>
                  <SelectItem value="converted">🎉 Convertido</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabela de Leads */}
        <Card>
          <CardHeader>
            <CardTitle>Leads ({filteredLeads.length})</CardTitle>
            <CardDescription>Clique em um lead para ver detalhes e editar</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">Carregando leads...</div>
            ) : filteredLeads.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">Nenhum lead encontrado</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="text-left py-3 px-4 font-medium">Nome</th>
                      <th className="text-left py-3 px-4 font-medium">Email</th>
                      <th className="text-left py-3 px-4 font-medium">Empresa</th>
                      <th className="text-left py-3 px-4 font-medium">Score</th>
                      <th className="text-left py-3 px-4 font-medium">Prioridade</th>
                      <th className="text-left py-3 px-4 font-medium">Status</th>
                      <th className="text-left py-3 px-4 font-medium">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map(lead => (
                      <tr key={lead.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{lead.name}</td>
                        <td className="py-3 px-4 text-muted-foreground">{lead.email}</td>
                        <td className="py-3 px-4">{lead.company}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <div className="w-16 bg-muted rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                                style={{ width: `${lead.score}%` }}
                              />
                            </div>
                            <span className="font-medium">{lead.score}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={priorityColors[lead.priority]}>
                            {lead.priority.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge className={statusColors[lead.status]}>
                            {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openLeadModal(lead)}
                          >
                            Ver Detalhes
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modal de Detalhes */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedLead?.name}</DialogTitle>
            <DialogDescription>{selectedLead?.email}</DialogDescription>
          </DialogHeader>

          {selectedLead && (
            <div className="space-y-6">
              {/* Informações Básicas */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Empresa</label>
                  <p className="text-lg font-medium">{selectedLead.company}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Indústria</label>
                  <p className="text-lg font-medium">{selectedLead.industry}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Funcionários</label>
                  <p className="text-lg font-medium">{selectedLead.employee_count}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Score</label>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                        style={{ width: `${selectedLead.score}%` }}
                      />
                    </div>
                    <span className="font-medium">{selectedLead.score}</span>
                  </div>
                </div>
              </div>

              {/* Desafios */}
              <div>
                <label className="text-sm font-medium text-muted-foreground">Desafio Principal</label>
                <p className="text-base">{selectedLead.main_challenge}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Pontos de Dor</label>
                <p className="text-base">{selectedLead.pain_points}</p>
              </div>

              {/* Impacto */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Tempo Desperdiçado</label>
                  <p className="text-lg font-medium">{selectedLead.time_wasted}h/semana</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Dinheiro Perdido</label>
                  <p className="text-lg font-medium">R$ {selectedLead.money_lost.toLocaleString()}</p>
                </div>
              </div>

              {/* Status e Prioridade */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Status</label>
                  <Select value={editingStatus} onValueChange={setEditingStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">✨ Novo</SelectItem>
                      <SelectItem value="contacted">📞 Contatado</SelectItem>
                      <SelectItem value="qualified">✅ Qualificado</SelectItem>
                      <SelectItem value="converted">🎉 Convertido</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Prioridade</label>
                  <p className="text-lg font-medium mt-2">
                    <Badge className={priorityColors[selectedLead.priority]}>
                      {selectedLead.priority.toUpperCase()}
                    </Badge>
                  </p>
                </div>
              </div>

              {/* Notas */}
              <div>
                <label className="text-sm font-medium text-muted-foreground mb-2 block">Notas</label>
                <Textarea
                  value={editingNotes}
                  onChange={e => setEditingNotes(e.target.value)}
                  placeholder="Adicione notas sobre este lead..."
                  className="min-h-24"
                />
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4">
                <Button onClick={handleUpdateLead} className="flex-1">
                  Salvar Alterações
                </Button>
                <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                  Fechar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
