// Quantrex LLC - Dashboard Overview Page
// Design: Modern SaaS dashboard with KPIs, charts and insights
// Features: Export to PNG, CSV, PDF - Connected to Demo API

import { useRef, useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ExportMenu, ChartExportButton } from '@/components/ExportMenu';
import { useDemoMode } from '@/contexts/DemoModeContext';
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Target,
  MousePointerClick,
  Eye,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  Clock,
  BarChart3,
  LineChart,
  Download,
  FileSpreadsheet,
  Loader2,
} from 'lucide-react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from 'recharts';
import { exportToCSV, formatFunnelForExport, formatTimeSeriesForExport } from '@/lib/export';
import { toast } from 'sonner';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  visitors: Eye,
  leads: Users,
  conversion: Target,
  revenue: DollarSign,
  cac: ShoppingCart,
  roi: TrendingUp,
};

interface DemoMetric {
  id: string;
  name: string;
  value: number;
  formattedValue: string;
  change: number;
  changeType: 'increase' | 'decrease';
  target: number;
  progress: number;
  trend: number[];
}

interface FunnelStage {
  stage: string;
  value: number;
  percentage: number;
}

interface InsightData {
  id: string;
  type: 'opportunity' | 'warning' | 'success';
  severity: string;
  title: string;
  description: string;
  impact: string;
}

export default function Dashboard() {
  const { isDemoMode } = useDemoMode();
  
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState<DemoMetric[]>([]);
  const [funnelData, setFunnelData] = useState<FunnelStage[]>([]);
  const [insights, setInsights] = useState<InsightData[]>([]);
  const [performanceData, setPerformanceData] = useState<{ name: string; visitors: number; leads: number; sales: number }[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/api/demo/metrics');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        
        setMetrics(result.metrics || []);
        setFunnelData(result.funnel || []);
        setInsights(result.insights || []);
        
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'];
        const visitorsMetric = result.metrics?.find((m: DemoMetric) => m.id === 'visitors');
        const leadsMetric = result.metrics?.find((m: DemoMetric) => m.id === 'leads');
        
        if (visitorsMetric?.trend && leadsMetric?.trend) {
          const perfData = months.map((name, i) => ({
            name,
            visitors: visitorsMetric.trend[i] || Math.round(visitorsMetric.value * (0.5 + i * 0.1)),
            leads: leadsMetric.trend[i] || Math.round(leadsMetric.value * (0.5 + i * 0.1)),
            sales: Math.round((leadsMetric.trend[i] || leadsMetric.value * 0.5) * 0.1),
          }));
          setPerformanceData(perfData);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const dashboardRef = useRef<HTMLDivElement>(null);
  const kpisRef = useRef<HTMLDivElement>(null);
  const performanceChartRef = useRef<HTMLDivElement>(null);
  const funnelChartRef = useRef<HTMLDivElement>(null);
  const insightsRef = useRef<HTMLDivElement>(null);

  const kpis = metrics.slice(0, 4).map(m => ({
    title: m.name,
    value: m.formattedValue,
    rawValue: m.value,
    change: `${m.changeType === 'increase' ? '+' : '-'}${m.change}%`,
    trend: m.changeType === 'increase' ? 'up' : 'down',
    icon: iconMap[m.id] || Eye,
    target: m.target.toString(),
    progress: m.progress,
  }));

  const kpisForExport = kpis.map(kpi => ({
    Métrica: kpi.title,
    Valor: kpi.value,
    'Valor Numérico': kpi.rawValue,
    Variação: kpi.change,
    Meta: kpi.target,
    'Progresso (%)': kpi.progress,
  }));

  const performanceForExport = performanceData.map(item => ({
    Período: item.name,
    Visitantes: item.visitors,
    Leads: item.leads,
    Vendas: item.sales,
  }));

  const funnelForExport = funnelData.map(item => ({
    Etapa: item.stage,
    Quantidade: item.value,
    'Taxa (%)': item.percentage,
  }));

  const handleExportKPIsCSV = () => {
    exportToCSV(kpisForExport, 'quantrex-kpis');
    toast.success('KPIs exportados!', { description: 'quantrex-kpis.csv foi baixado.' });
  };

  const handleExportPerformanceCSV = () => {
    exportToCSV(performanceForExport, 'quantrex-performance');
    toast.success('Dados de performance exportados!', { description: 'quantrex-performance.csv foi baixado.' });
  };

  const handleExportFunnelCSV = () => {
    exportToCSV(funnelForExport, 'quantrex-funil');
    toast.success('Dados do funil exportados!', { description: 'quantrex-funil.csv foi baixado.' });
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6" ref={dashboardRef}>
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">Visão geral do desempenho de marketing e vendas</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Clock className="w-4 h-4" />
              Últimos 30 dias
            </Button>
            <ExportMenu
              elementRef={dashboardRef}
              data={[...kpisForExport, ...performanceForExport]}
              filename="quantrex-dashboard-completo"
              title="Dashboard Quantrex - Relatório Completo"
              variant="default"
              className="bg-blue-600 hover:bg-blue-700"
            />
          </div>
        </div>

        {/* KPI Cards */}
        <div ref={kpisRef}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Métricas Principais</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-1.5 text-gray-500 hover:text-gray-700"
              onClick={handleExportKPIsCSV}
            >
              <FileSpreadsheet className="w-4 h-4" />
              CSV
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi) => {
              const Icon = kpi.icon;
              const isUp = kpi.trend === 'up';
              
              return (
                <Card key={kpi.title} className="relative overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-500">{kpi.title}</p>
                        <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
                        <div className="flex items-center gap-2">
                          <span className={`flex items-center text-sm font-medium ${isUp ? 'text-green-600' : 'text-red-600'}`}>
                            {isUp ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                            {kpi.change}
                          </span>
                          <span className="text-xs text-gray-400">vs mês anterior</span>
                        </div>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-xl">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Meta: {kpi.target}</span>
                        <span className="font-medium text-gray-700">{kpi.progress}%</span>
                      </div>
                      <Progress value={kpi.progress} className="h-1.5" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Desempenho</CardTitle>
                  <CardDescription>Visitantes, leads e vendas ao longo do tempo</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-1.5 text-gray-500 hover:text-gray-700"
                    onClick={handleExportPerformanceCSV}
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    CSV
                  </Button>
                  <ExportMenu
                    elementRef={performanceChartRef}
                    data={performanceForExport}
                    filename="quantrex-performance"
                    title="Gráfico de Desempenho"
                    variant="ghost"
                    size="sm"
                    iconOnly
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]" ref={performanceChartRef}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                    <YAxis stroke="#9CA3AF" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #E5E7EB',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="visitors" 
                      stroke="#2563EB" 
                      fillOpacity={1} 
                      fill="url(#colorVisitors)" 
                      strokeWidth={2}
                      name="Visitantes"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="leads" 
                      stroke="#10B981" 
                      fillOpacity={1} 
                      fill="url(#colorLeads)" 
                      strokeWidth={2}
                      name="Leads"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Funnel Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Funil de Conversão</CardTitle>
                  <CardDescription>Taxa de conversão por etapa</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-1.5 text-gray-500 hover:text-gray-700"
                    onClick={handleExportFunnelCSV}
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    CSV
                  </Button>
                  <ExportMenu
                    elementRef={funnelChartRef}
                    data={funnelForExport}
                    filename="quantrex-funil"
                    title="Funil de Conversão"
                    variant="ghost"
                    size="sm"
                    iconOnly
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4" ref={funnelChartRef}>
                {funnelData.map((stage, index) => {
                  const widthPercentage = Math.max(20, (stage.value / funnelData[0].value) * 100);
                  const colors = [
                    'bg-blue-500',
                    'bg-blue-400',
                    'bg-cyan-500',
                    'bg-emerald-500',
                    'bg-amber-500',
                    'bg-green-500',
                  ];
                  
                  return (
                    <div key={stage.stage} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-700">{stage.stage}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-900 font-semibold">
                            {stage.value.toLocaleString()}
                          </span>
                          <span className="text-gray-400 text-xs w-12 text-right">
                            {stage.percentage}%
                          </span>
                        </div>
                      </div>
                      <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
                        <div 
                          className={`h-full ${colors[index]} rounded-lg transition-all duration-500`}
                          style={{ width: `${widthPercentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                  Insights & Recomendações
                </CardTitle>
                <CardDescription>Análises geradas por IA baseadas nos seus dados</CardDescription>
              </div>
              <Badge variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-100">
                3 novos
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4" ref={insightsRef}>
              {insights.map((insight) => {
                const Icon = insight.icon;
                
                return (
                  <div 
                    key={insight.id}
                    className={`p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors ${insight.bgColor}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                        <Icon className={`w-5 h-5 ${insight.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{insight.description}</p>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`shrink-0 ${
                              insight.type === 'opportunity' ? 'border-green-200 text-green-700 bg-green-50' :
                              insight.type === 'warning' ? 'border-amber-200 text-amber-700 bg-amber-50' :
                              'border-blue-200 text-blue-700 bg-blue-50'
                            }`}
                          >
                            {insight.impact}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-3">
                          <Button size="sm" variant="outline" className="text-xs h-8">
                            Ver detalhes
                          </Button>
                          <Button size="sm" variant="ghost" className="text-xs h-8 text-gray-500">
                            Dispensar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
