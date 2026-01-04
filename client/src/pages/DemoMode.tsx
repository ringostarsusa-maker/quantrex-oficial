import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useDemoMode } from '@/contexts/DemoModeContext';
import oliverAvatar from '@/assets/oliver-avatar.png';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from 'recharts';
import {
  Users,
  TrendingUp,
  DollarSign,
  Target,
  Send,
  Activity,
  Shield,
  LayoutDashboard,
  PieChart as PieChartIcon,
  Settings,
  Bell,
  Search,
  Building2,
  Zap,
  ArrowUp,
  Bot,
  Plus,
  GripVertical,
  Phone,
  Mail,
  Trash2,
  Eye,
  Sparkles,
  UserPlus,
  CheckCircle,
  Clock,
  Globe,
} from 'lucide-react';

interface SandboxLead {
  id: string;
  session_id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  segment: 'enterprise' | 'mid_market' | 'smb' | 'startup';
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  value: number;
  score: number;
  priority: 'low' | 'medium' | 'high' | 'hot';
  source: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

interface SandboxActivity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'stage_change' | 'deal_created';
  description: string;
  created_at: string;
  lead_id?: string;
}

const STAGE_LABELS: Record<string, string> = {
  prospecting: 'Prospecção',
  qualification: 'Qualificação',
  proposal: 'Proposta',
  negotiation: 'Negociação',
  closed_won: 'Fechado',
};

const SEGMENT_LABELS: Record<string, string> = {
  enterprise: 'Enterprise',
  mid_market: 'Mid-Market',
  smb: 'SMB',
  startup: 'Startup',
};

const segmentData = [
  { name: 'Enterprise', value: 45, color: '#1e40af' },
  { name: 'Mid-Market', value: 30, color: '#3b82f6' },
  { name: 'SMB', value: 15, color: '#64748b' },
  { name: 'Startup', value: 10, color: '#94a3b8' },
];

const activityData = [
  { day: 'Seg', calls: 245, meetings: 67 },
  { day: 'Ter', calls: 312, meetings: 89 },
  { day: 'Qua', calls: 287, meetings: 78 },
  { day: 'Qui', calls: 356, meetings: 95 },
  { day: 'Sex', calls: 298, meetings: 72 },
];

export default function DemoMode() {
  const { isDemoMode, enableDemoMode } = useDemoMode();
  const [activeNav, setActiveNav] = useState('dashboard');
  const [sessionId] = useState(() => `session_${Date.now()}`);
  const [leads, setLeads] = useState<SandboxLead[]>([]);
  const [activities, setActivities] = useState<SandboxActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewLeadDialog, setShowNewLeadDialog] = useState(false);
  const [selectedLead, setSelectedLead] = useState<SandboxLead | null>(null);
  const [draggedLead, setDraggedLead] = useState<SandboxLead | null>(null);
  
  const [oliverMessage, setOliverMessage] = useState('');
  const [oliverChat, setOliverChat] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'Olá! Sou o Oliver, seu assistente de vendas. Estou aqui para ajudar você a explorar o sandbox. Cadastre leads, mova pelo pipeline e me pergunte sobre métricas.' }
  ]);
  const [isOliverTyping, setIsOliverTyping] = useState(false);

  const [newLead, setNewLead] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    segment: 'smb' as const,
    value: 50000,
    source: 'Website',
  });

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pipeline', label: 'Pipeline', icon: Target },
    { id: 'analytics', label: 'Analytics', icon: PieChartIcon },
    { id: 'automations', label: 'Automações', icon: Zap },
    { id: 'integrations', label: 'Integrações', icon: Globe },
    { id: 'oliver', label: 'Oliver', icon: Bot },
  ];

  useEffect(() => {
    if (!isDemoMode) {
      enableDemoMode();
    }
  }, [isDemoMode, enableDemoMode]);

  const fetchLeads = useCallback(async () => {
    try {
      const response = await fetch(`/api/demo/sandbox/leads?sessionId=${sessionId}`);
      const data = await response.json();
      if (data.success) {
        setLeads(data.leads || []);
      }
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  const fetchActivities = useCallback(async () => {
    try {
      const response = await fetch(`/api/demo/sandbox/activities?sessionId=${sessionId}&limit=20`);
      const data = await response.json();
      if (data.success) {
        setActivities(data.activities || []);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
    }
  }, [sessionId]);

  useEffect(() => {
    fetchLeads();
    fetchActivities();
  }, [fetchLeads, fetchActivities]);

  const handleCreateLead = async () => {
    try {
      const response = await fetch(`/api/demo/sandbox/leads?sessionId=${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newLead,
          stage: 'prospecting',
          score: Math.floor(Math.random() * 40) + 60,
          priority: 'medium',
        }),
      });
      
      const data = await response.json();
      if (data.success && data.lead) {
        setLeads(prev => [data.lead, ...prev]);
        setShowNewLeadDialog(false);
        setNewLead({
          name: '',
          email: '',
          phone: '',
          company: '',
          position: '',
          segment: 'smb',
          value: 50000,
          source: 'Website',
        });
        fetchActivities();
      }
    } catch (error) {
      console.error('Error creating lead:', error);
    }
  };

  const handleStageChange = async (leadId: string, newStage: SandboxLead['stage'], previousStage: string) => {
    try {
      const response = await fetch(`/api/demo/sandbox/leads/${leadId}/stage?sessionId=${sessionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: newStage, previousStage }),
      });
      
      const data = await response.json();
      if (data.success) {
        setLeads(prev => prev.map(l => l.id === leadId ? { ...l, stage: newStage } : l));
        fetchActivities();
      }
    } catch (error) {
      console.error('Error updating stage:', error);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    try {
      const response = await fetch(`/api/demo/sandbox/leads/${leadId}?sessionId=${sessionId}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      if (data.success) {
        setLeads(prev => prev.filter(l => l.id !== leadId));
      }
    } catch (error) {
      console.error('Error deleting lead:', error);
    }
  };

  const handleOliverSend = async () => {
    if (!oliverMessage.trim() || isOliverTyping) return;
    
    const userMsg = oliverMessage;
    setOliverChat(prev => [...prev, { role: 'user', content: userMsg }]);
    setOliverMessage('');
    setIsOliverTyping(true);

    try {
      const response = await fetch('/api/demo/oliver/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-user-language': 'pt' },
        body: JSON.stringify({ message: userMsg, sessionId }),
      });
      
      const data = await response.json();
      
      if (data.success && data.response) {
        setOliverChat(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        setOliverChat(prev => [...prev, { role: 'assistant', content: 'Analisando seus dados... O que você gostaria de explorar?' }]);
      }
    } catch (error) {
      setOliverChat(prev => [...prev, { role: 'assistant', content: 'Desculpe, tive um problema de conexão. Por favor, tente novamente.' }]);
    } finally {
      setIsOliverTyping(false);
    }
  };

  const handleDragStart = (lead: SandboxLead) => {
    setDraggedLead(lead);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (stage: SandboxLead['stage']) => {
    if (draggedLead && draggedLead.stage !== stage) {
      handleStageChange(draggedLead.id, stage, draggedLead.stage);
    }
    setDraggedLead(null);
  };

  const getLeadsByStage = (stage: string) => leads.filter(l => l.stage === stage);
  const getTotalValue = () => leads.reduce((sum, l) => sum + l.value, 0);
  const getAverageScore = () => leads.length > 0 ? Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length) : 0;

  const kpiCards = [
    { 
      label: 'Pipeline Total', 
      value: `R$ ${(getTotalValue() / 1000000).toFixed(2)}M`, 
      change: '+18.4%', 
      sublabel: `${leads.length} oportunidades`,
      icon: Target
    },
    { 
      label: 'Leads Qualificados', 
      value: leads.filter(l => l.stage !== 'prospecting').length.toString(),
      change: '+12.7%', 
      sublabel: 'Em qualificação ou superior',
      icon: Users
    },
    { 
      label: 'Score Médio', 
      value: `${getAverageScore()}`, 
      change: '+5.2%', 
      sublabel: 'Qualidade dos leads',
      icon: TrendingUp
    },
    { 
      label: 'Taxa de Conversão', 
      value: `${leads.length > 0 ? Math.round((leads.filter(l => l.stage === 'closed_won').length / leads.length) * 100) : 0}%`, 
      change: '+3.1%', 
      sublabel: 'Leads convertidos',
      icon: Activity
    },
  ];

  const revenueData = [
    { month: 'Jan', revenue: getTotalValue() * 0.6, target: getTotalValue() * 0.55 },
    { month: 'Fev', revenue: getTotalValue() * 0.7, target: getTotalValue() * 0.6 },
    { month: 'Mar', revenue: getTotalValue() * 0.75, target: getTotalValue() * 0.65 },
    { month: 'Abr', revenue: getTotalValue() * 0.85, target: getTotalValue() * 0.7 },
    { month: 'Mai', revenue: getTotalValue() * 0.9, target: getTotalValue() * 0.8 },
    { month: 'Jun', revenue: getTotalValue(), target: getTotalValue() * 0.85 },
  ];

  if (isLoading) {
    return (
      <div className="enterprise-sandbox min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-12 h-12 border-2 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 text-[15px] font-medium">Carregando sandbox...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="enterprise-sandbox min-h-screen">
      {/* Sidebar */}
      <aside className="w-[260px] enterprise-sidebar flex flex-col fixed left-0 top-0 h-screen z-50">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <img 
              src="/images/quantrex-logo.png" 
              alt="Quantrex" 
              className="w-10 h-10 object-contain rounded-xl"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div className="w-10 h-10 rounded-xl bg-slate-900 items-center justify-center hidden">
              <span className="text-white font-semibold text-[16px]">Q</span>
            </div>
            <div>
              <h1 className="font-semibold text-slate-900 text-[16px] tracking-[-0.01em]">Quantrex</h1>
              <span className="text-[12px] text-slate-500">Enterprise Platform</span>
            </div>
          </div>
        </div>

        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <Building2 className="w-5 h-5 text-slate-500" />
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-slate-900 truncate">TechScale Corp</p>
              <p className="text-[12px] text-slate-500">Plano Enterprise</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`enterprise-nav-item w-full ${activeNav === item.id ? 'active' : ''}`}
            >
              <item.icon className="w-[18px] h-[18px]" />
              <span>{item.label}</span>
              {item.id === 'oliver' && (
                <span className="ml-auto enterprise-badge-success text-[10px] px-2 py-0.5 rounded">Agent</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {['SOC 2', 'ISO 27001', 'LGPD', 'GDPR'].map((cert) => (
              <span key={cert} className="enterprise-badge text-[10px] px-2 py-1 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                {cert}
              </span>
            ))}
          </div>
          <button className="enterprise-nav-item w-full">
            <Settings className="w-[18px] h-[18px]" />
            <span>Configurações</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-[260px]">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
          <div className="flex items-center justify-between px-10 py-4">
            <div className="flex items-center gap-4">
              <span className="enterprise-badge text-[11px] font-medium px-3 py-1.5 bg-slate-900 text-white rounded-lg">
                SANDBOX MODE
              </span>
              <span className="text-slate-500 text-[14px]">Ambiente de demonstração</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Buscar leads, deals..." 
                  className="enterprise-input w-72 pl-10"
                />
              </div>
              <button className="relative p-2.5 rounded-lg hover:bg-slate-100 transition-colors">
                <Bell className="w-5 h-5 text-slate-500" />
                {activities.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full" />
                )}
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center text-white text-[13px] font-medium">
                  MC
                </div>
                <div className="text-right">
                  <p className="text-[14px] font-medium text-slate-900">Maria Costa</p>
                  <p className="text-[12px] text-slate-500">CEO</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="px-10 py-8">
          <Tabs value={activeNav} onValueChange={setActiveNav} className="space-y-8">
            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="mt-0 space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[24px] font-semibold text-slate-900 tracking-[-0.01em]">Visão Executiva</h2>
                  <p className="text-[15px] text-slate-500 mt-1">Métricas em tempo real do seu negócio</p>
                </div>
                <Dialog open={showNewLeadDialog} onOpenChange={setShowNewLeadDialog}>
                  <DialogTrigger asChild>
                    <button className="enterprise-btn-primary flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Novo Lead
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg bg-white text-slate-900">
                    <DialogHeader>
                      <DialogTitle className="text-[18px] font-semibold text-slate-900">Cadastrar Novo Lead</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 mt-6 [&_input]:text-slate-900 [&_input]:placeholder:text-slate-400">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Nome Completo</Label>
                          <Input
                            placeholder="João Silva"
                            value={newLead.name}
                            onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                            className="enterprise-input"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">E-mail</Label>
                          <Input
                            type="email"
                            placeholder="joao@empresa.com"
                            value={newLead.email}
                            onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                            className="enterprise-input"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Telefone</Label>
                          <Input
                            placeholder="(11) 99999-9999"
                            value={newLead.phone}
                            onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                            className="enterprise-input"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Empresa</Label>
                          <Input
                            placeholder="TechCorp Ltda"
                            value={newLead.company}
                            onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                            className="enterprise-input"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Cargo</Label>
                          <Input
                            placeholder="Diretor de TI"
                            value={newLead.position}
                            onChange={(e) => setNewLead({ ...newLead, position: e.target.value })}
                            className="enterprise-input"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Segmento</Label>
                          <Select value={newLead.segment} onValueChange={(v) => setNewLead({ ...newLead, segment: v as any })}>
                            <SelectTrigger className="enterprise-input">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="enterprise">Enterprise</SelectItem>
                              <SelectItem value="mid_market">Mid-Market</SelectItem>
                              <SelectItem value="smb">SMB</SelectItem>
                              <SelectItem value="startup">Startup</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Valor Estimado (R$)</Label>
                          <Input
                            type="number"
                            placeholder="50000"
                            value={newLead.value}
                            onChange={(e) => setNewLead({ ...newLead, value: parseInt(e.target.value) || 0 })}
                            className="enterprise-input"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-[13px] font-medium text-slate-700">Origem</Label>
                          <Select value={newLead.source} onValueChange={(v) => setNewLead({ ...newLead, source: v })}>
                            <SelectTrigger className="enterprise-input">
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Website">Website</SelectItem>
                              <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                              <SelectItem value="Indicação">Indicação</SelectItem>
                              <SelectItem value="Evento">Evento</SelectItem>
                              <SelectItem value="Outbound">Outbound</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <button onClick={handleCreateLead} className="enterprise-btn-primary w-full flex items-center justify-center gap-2 mt-2">
                        <UserPlus className="w-4 h-4" />
                        Cadastrar Lead
                      </button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-4 gap-6">
                {kpiCards.map((kpi, index) => (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="enterprise-kpi"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                        <kpi.icon className="w-5 h-5 text-slate-600" />
                      </div>
                      <span className="enterprise-badge-success flex items-center gap-1 text-[12px]">
                        <ArrowUp className="w-3 h-3" />
                        {kpi.change}
                      </span>
                    </div>
                    <p className="text-[13px] text-slate-500 mb-1">{kpi.label}</p>
                    <p className="text-[28px] font-semibold text-slate-900 tracking-[-0.02em] mb-1">{kpi.value}</p>
                    <p className="text-[12px] text-slate-400">{kpi.sublabel}</p>
                  </motion.div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 enterprise-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-[16px] font-semibold text-slate-900">Pipeline por Período</h3>
                      <p className="text-[13px] text-slate-500 mt-0.5">Evolução mensal do pipeline</p>
                    </div>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1e40af" stopOpacity={0.12}/>
                            <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                        <Tooltip 
                          formatter={(value: number) => [`R$ ${(value / 1000).toFixed(1)}k`, '']}
                          contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#1e40af" strokeWidth={2} fill="url(#colorRevenue)" dot={{ fill: '#1e40af', strokeWidth: 0, r: 4 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="enterprise-card p-6">
                  <h3 className="text-[16px] font-semibold text-slate-900 mb-1">Atividades Recentes</h3>
                  <p className="text-[13px] text-slate-500 mb-4">Últimas movimentações</p>
                  <ScrollArea className="h-56">
                    <div className="space-y-3">
                      {activities.length === 0 ? (
                        <p className="text-[13px] text-slate-400 text-center py-6">Cadastre um lead para ver atividades</p>
                      ) : (
                        activities.slice(0, 6).map((activity, i) => (
                          <motion.div
                            key={activity.id || i}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-start gap-3 p-3 rounded-lg bg-slate-50"
                          >
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              activity.type === 'deal_created' ? 'bg-blue-100 text-blue-700' :
                              activity.type === 'stage_change' ? 'bg-slate-100 text-slate-600' :
                              'bg-slate-200 text-slate-600'
                            }`}>
                              {activity.type === 'deal_created' ? <UserPlus className="w-4 h-4" /> :
                               activity.type === 'stage_change' ? <CheckCircle className="w-4 h-4" /> :
                               <Activity className="w-4 h-4" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-[13px] text-slate-700 line-clamp-2">{activity.description}</p>
                              <p className="text-[11px] text-slate-400 mt-1">
                                {new Date(activity.created_at).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </TabsContent>

            {/* Pipeline Tab */}
            <TabsContent value="pipeline" className="mt-0 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[24px] font-semibold text-slate-900 tracking-[-0.01em]">Pipeline de Vendas</h2>
                  <p className="text-[15px] text-slate-500 mt-1">{leads.length} leads ativos — arraste para mover entre estágios</p>
                </div>
                <Dialog open={showNewLeadDialog} onOpenChange={setShowNewLeadDialog}>
                  <DialogTrigger asChild>
                    <button className="enterprise-btn-primary flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Novo Lead
                    </button>
                  </DialogTrigger>
                </Dialog>
              </div>

              <div className="grid grid-cols-5 gap-6">
                {(['prospecting', 'qualification', 'proposal', 'negotiation', 'closed_won'] as const).map((stage) => {
                  const stageLeads = getLeadsByStage(stage);
                  const stageValue = stageLeads.reduce((sum, l) => sum + l.value, 0);
                  
                  return (
                    <div
                      key={stage}
                      className={`enterprise-pipeline-col min-h-[480px] ${draggedLead ? 'border-dashed border-2 border-blue-300' : ''}`}
                      onDragOver={handleDragOver}
                      onDrop={() => handleDrop(stage)}
                    >
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                        <div>
                          <h3 className="text-[14px] font-semibold text-slate-800">{STAGE_LABELS[stage]}</h3>
                          <p className="text-[12px] text-slate-500">{stageLeads.length} leads</p>
                        </div>
                        <span className="enterprise-badge text-[11px]">
                          R$ {(stageValue / 1000).toFixed(0)}k
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        <AnimatePresence>
                          {stageLeads.map((lead) => (
                            <motion.div
                              key={lead.id}
                              layout
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              draggable
                              onDragStart={() => handleDragStart(lead)}
                              className="enterprise-pipeline-card cursor-grab active:cursor-grabbing"
                            >
                              <div className="flex items-start gap-2 mb-2">
                                <GripVertical className="w-4 h-4 text-slate-300 mt-0.5 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                  <p className="text-[13px] font-medium text-slate-900 truncate">{lead.name}</p>
                                  <p className="text-[12px] text-slate-500 truncate">{lead.company}</p>
                                </div>
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                <span className={`text-[11px] font-medium px-2 py-0.5 rounded ${
                                  lead.score >= 80 ? 'bg-blue-100 text-blue-700' :
                                  lead.score >= 60 ? 'bg-slate-200 text-slate-700' :
                                  'bg-slate-100 text-slate-600'
                                }`}>
                                  {lead.score}pts
                                </span>
                                <span className="text-[12px] font-medium text-slate-700">
                                  R$ {(lead.value / 1000).toFixed(0)}k
                                </span>
                              </div>
                              <div className="flex items-center gap-1 mt-3 pt-2 border-t border-slate-100">
                                <button onClick={() => setSelectedLead(lead)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                                  <Phone className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                                  <Mail className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => handleDeleteLead(lead.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors ml-auto">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="mt-0 space-y-6">
              <div>
                <h2 className="text-[24px] font-semibold text-slate-900 tracking-[-0.01em]">Analytics</h2>
                <p className="text-[15px] text-slate-500 mt-1">Métricas detalhadas e insights</p>
              </div>

              <div className="grid grid-cols-4 gap-6">
                {[
                  { label: 'ROI de Marketing', value: '847%', change: '+24%' },
                  { label: 'Ciclo de Vendas', value: '32 dias', change: '-5 dias' },
                  { label: 'Win Rate', value: `${leads.length > 0 ? Math.round((getLeadsByStage('closed_won').length / leads.length) * 100) : 24}%`, change: '+3.2%' },
                  { label: 'Ticket Médio', value: `R$ ${leads.length > 0 ? Math.round(getTotalValue() / leads.length / 1000) : 151}k`, change: '+12%' },
                ].map((metric) => (
                  <div key={metric.label} className="enterprise-kpi">
                    <p className="text-[13px] text-slate-500 mb-2">{metric.label}</p>
                    <p className="text-[28px] font-semibold text-slate-900 tracking-[-0.02em] mb-1">{metric.value}</p>
                    <span className="enterprise-badge-success text-[12px] flex items-center gap-1 w-fit">
                      <ArrowUp className="w-3 h-3" />
                      {metric.change}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="enterprise-card p-6">
                  <h3 className="text-[16px] font-semibold text-slate-900 mb-4">Segmentação</h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={segmentData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                          {segmentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="enterprise-card p-6">
                  <h3 className="text-[16px] font-semibold text-slate-900 mb-4">Atividades da Equipe</h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activityData} barGap={8}>
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                        <Tooltip contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '10px' }} />
                        <Bar dataKey="calls" fill="#1e40af" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="meetings" fill="#64748b" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Automations Tab */}
            <TabsContent value="automations" className="mt-0 space-y-6">
              <div>
                <h2 className="text-[24px] font-semibold text-slate-900 tracking-[-0.01em]">Automações</h2>
                <p className="text-[15px] text-slate-500 mt-1">Workflows automatizados</p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {[
                  { name: 'Follow-up Automático', executions: '12.847', icon: Mail },
                  { name: 'Lead Scoring', executions: `${leads.length * 100}`, icon: Target },
                  { name: 'Notificações', executions: '3.456', icon: Bell },
                  { name: 'Sync CRM', executions: '847', icon: Activity },
                  { name: 'Relatórios', executions: '48', icon: Clock },
                  { name: 'Campanhas', executions: '24.500', icon: Mail },
                ].map((automation) => (
                  <div key={automation.name} className="enterprise-card p-5 hover:border-blue-200 cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                        <automation.icon className="w-5 h-5 text-slate-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-slate-900">{automation.name}</p>
                        <p className="text-[12px] text-slate-500">{automation.executions} execuções</p>
                      </div>
                      <span className="enterprise-badge-success text-[11px]">Ativo</span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Integrations Tab */}
            <TabsContent value="integrations" className="mt-0 space-y-6">
              <div>
                <h2 className="text-[24px] font-semibold text-slate-900 tracking-[-0.01em]">Integrações</h2>
                <p className="text-[15px] text-slate-500 mt-1">Conecte suas ferramentas</p>
              </div>

              <div className="grid grid-cols-4 gap-6">
                {[
                  { name: 'Salesforce', status: 'connected', icon: '💼' },
                  { name: 'HubSpot', status: 'connected', icon: '🟠' },
                  { name: 'Google Sheets', status: 'connected', icon: '📊' },
                  { name: 'Slack', status: 'connected', icon: '💬' },
                  { name: 'Notion', status: 'connected', icon: '📝' },
                  { name: 'Gmail', status: 'connected', icon: '✉️' },
                  { name: 'WhatsApp', status: 'connected', icon: '💚' },
                  { name: 'Stripe', status: 'pending', icon: '💳' },
                ].map((integration) => (
                  <div key={integration.name} className="enterprise-card p-5 text-center hover:border-blue-200 cursor-pointer">
                    <div className="text-3xl mb-3">{integration.icon}</div>
                    <p className="text-[14px] font-medium text-slate-900 mb-2">{integration.name}</p>
                    <span className={integration.status === 'connected' ? 'enterprise-badge-success text-[11px]' : 'enterprise-badge-warning text-[11px]'}>
                      {integration.status === 'connected' ? 'Conectado' : 'Pendente'}
                    </span>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Oliver Agent Tab */}
            <TabsContent value="oliver" className="mt-0">
              <div className="max-w-3xl mx-auto">
                <div className="enterprise-card overflow-hidden">
                  <div className="bg-slate-900 p-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={oliverAvatar} alt="Oliver" className="w-12 h-12 rounded-xl object-cover" />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                          <Sparkles className="w-2.5 h-2.5 text-white" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-[18px] font-semibold text-white">Oliver</h3>
                        <p className="text-[13px] text-slate-400">Assistente de vendas inteligente</p>
                      </div>
                      <span className="ml-auto text-[11px] px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400">Online</span>
                    </div>
                  </div>
                  
                  <ScrollArea className="h-80 p-6 bg-slate-50">
                    <div className="space-y-4">
                      {oliverChat.map((msg, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[80%] p-4 rounded-2xl ${
                            msg.role === 'user' 
                              ? 'bg-slate-900 text-white' 
                              : 'bg-white border border-slate-200 text-slate-800'
                          }`}>
                            {msg.role === 'assistant' && (
                              <div className="flex items-center gap-2 mb-2">
                                <img src={oliverAvatar} alt="Oliver" className="w-5 h-5 rounded-full object-cover" />
                                <span className="text-[11px] font-medium text-slate-500">Oliver</span>
                              </div>
                            )}
                            <p className="text-[14px] leading-relaxed">{msg.content}</p>
                          </div>
                        </motion.div>
                      ))}
                      {isOliverTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                          <img src={oliverAvatar} alt="Oliver" className="w-5 h-5 rounded-full object-cover" />
                          <div className="flex gap-1">
                            {[0, 1, 2].map(i => (
                              <span key={i} className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </ScrollArea>

                  <div className="border-t border-slate-200 p-4 bg-white">
                    <form onSubmit={(e) => { e.preventDefault(); handleOliverSend(); }} className="flex gap-3">
                      <input
                        type="text"
                        placeholder="Pergunte sobre pipeline, leads, receita..."
                        value={oliverMessage}
                        onChange={(e) => setOliverMessage(e.target.value)}
                        className="enterprise-input flex-1"
                        disabled={isOliverTyping}
                      />
                      <button type="submit" disabled={isOliverTyping || !oliverMessage.trim()} className="enterprise-btn-primary px-4">
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {['Pipeline atual', 'Leads quentes', 'Performance'].map((suggestion) => (
                        <button key={suggestion} onClick={() => setOliverMessage(suggestion)} className="text-[12px] px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Lead Detail Modal */}
      <Dialog open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
        <DialogContent className="max-w-lg bg-white">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold">Detalhes do Lead</DialogTitle>
          </DialogHeader>
          {selectedLead && (
            <div className="space-y-5 mt-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center text-white text-[18px] font-semibold">
                  {selectedLead.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-slate-900">{selectedLead.name}</h3>
                  <p className="text-[14px] text-slate-500">{selectedLead.position} • {selectedLead.company}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-[12px] text-slate-500 mb-1">E-mail</p>
                  <p className="text-[14px] text-slate-900">{selectedLead.email}</p>
                </div>
                <div>
                  <p className="text-[12px] text-slate-500 mb-1">Telefone</p>
                  <p className="text-[14px] text-slate-900">{selectedLead.phone}</p>
                </div>
                <div>
                  <p className="text-[12px] text-slate-500 mb-1">Segmento</p>
                  <p className="text-[14px] text-slate-900">{SEGMENT_LABELS[selectedLead.segment]}</p>
                </div>
                <div>
                  <p className="text-[12px] text-slate-500 mb-1">Valor</p>
                  <p className="text-[14px] font-semibold text-slate-900">R$ {selectedLead.value.toLocaleString('pt-BR')}</p>
                </div>
                <div>
                  <p className="text-[12px] text-slate-500 mb-1">Score</p>
                  <span className={`text-[12px] font-medium px-2 py-0.5 rounded ${
                    selectedLead.score >= 80 ? 'bg-blue-100 text-blue-700' :
                    selectedLead.score >= 60 ? 'bg-slate-200 text-slate-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {selectedLead.score} pontos
                  </span>
                </div>
                <div>
                  <p className="text-[12px] text-slate-500 mb-1">Estágio</p>
                  <span className="enterprise-badge text-[12px]">{STAGE_LABELS[selectedLead.stage]}</span>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button className="flex-1 py-2.5 px-4 rounded-lg border border-slate-200 text-[14px] font-medium text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  Ligar
                </button>
                <button className="flex-1 py-2.5 px-4 rounded-lg border border-slate-200 text-[14px] font-medium text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  E-mail
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Oliver Agent Floating Button */}
      <motion.button
        onClick={() => setActiveNav('oliver')}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:shadow-xl group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <img 
          src={oliverAvatar} 
          alt="Oliver" 
          className="w-full h-full rounded-full object-cover"
        />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
          <Sparkles className="w-2.5 h-2.5 text-white" />
        </span>
        <span className="absolute -top-10 right-0 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Falar com Oliver
        </span>
      </motion.button>
    </div>
  );
}
