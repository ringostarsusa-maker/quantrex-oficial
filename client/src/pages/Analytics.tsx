/**
 * Analytics Page - Dashboard de Métricas de Engajamento
 * Mostra ROI do Oliver e métricas de conversão
 */

import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TrendingUp, Users, MessageSquare, Zap, Volume2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface MetricCard {
  title: string;
  value: string | number;
  change: string;
  icon: React.ReactNode;
  color: string;
}

interface AnalyticsData {
  totalChats: number;
  leadsQualified: number;
  conversionRate: number;
  voiceUsagePercent: number;
  avgConversationTime: number;
  dailyData: Array<{
    date: string;
    chats: number;
    leads: number;
    conversions: number;
  }>;
}

export default function Analytics() {
  const { t } = useLanguage();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalChats: 0,
    leadsQualified: 0,
    conversionRate: 0,
    voiceUsagePercent: 0,
    avgConversationTime: 0,
    dailyData: [],
  });
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'7d' | '30d'>('7d');

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      // Simular dados de analytics (em produção, buscar da API)
      const mockData: AnalyticsData = {
        totalChats: 342,
        leadsQualified: 87,
        conversionRate: 25.4,
        voiceUsagePercent: 38.7,
        avgConversationTime: 4.2,
        dailyData: [
          { date: '1 Dec', chats: 24, leads: 6, conversions: 2 },
          { date: '2 Dec', chats: 32, leads: 8, conversions: 2 },
          { date: '3 Dec', chats: 28, leads: 7, conversions: 1 },
          { date: '4 Dec', chats: 35, leads: 9, conversions: 3 },
          { date: '5 Dec', chats: 42, leads: 11, conversions: 3 },
          { date: '6 Dec', chats: 38, leads: 10, conversions: 2 },
          { date: '7 Dec', chats: 43, leads: 12, conversions: 4 },
        ],
      };
      setAnalyticsData(mockData);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const metrics: MetricCard[] = [
    {
      title: 'Total de Chats',
      value: analyticsData.totalChats,
      change: '+12.5%',
      icon: <MessageSquare className="w-6 h-6" />,
      color: 'from-blue-500/20 to-blue-500/10',
    },
    {
      title: 'Leads Qualificados',
      value: analyticsData.leadsQualified,
      change: '+8.3%',
      icon: <Users className="w-6 h-6" />,
      color: 'from-cyan-500/20 to-cyan-500/10',
    },
    {
      title: 'Taxa de Conversão',
      value: `${analyticsData.conversionRate}%`,
      change: '+2.1%',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-green-500/20 to-green-500/10',
    },
    {
      title: 'Uso de Voz',
      value: `${analyticsData.voiceUsagePercent}%`,
      change: '+5.7%',
      icon: <Volume2 className="w-6 h-6" />,
      color: 'from-purple-500/20 to-purple-500/10',
    },
  ];

  const pieData = [
    { name: 'Com Voz', value: analyticsData.voiceUsagePercent },
    { name: 'Sem Voz', value: 100 - analyticsData.voiceUsagePercent },
  ];

  const COLORS = ['#06B6D4', '#0F172A'];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Analytics</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Métricas de engajamento e ROI do Oliver
            </p>

            {/* Date Range Selector */}
            <div className="flex gap-4">
              <button
                onClick={() => setDateRange('7d')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  dateRange === '7d'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                Últimos 7 dias
              </button>
              <button
                onClick={() => setDateRange('30d')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  dateRange === '30d'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                Últimos 30 dias
              </button>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-lg border border-muted-foreground/10 bg-gradient-to-br ${metric.color}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <div className="text-cyan-400">{metric.icon}</div>
                  </div>
                  <span className="text-sm font-medium text-green-400">{metric.change}</span>
                </div>
                <h3 className="text-sm text-muted-foreground mb-2">{metric.title}</h3>
                <p className="text-3xl font-bold text-foreground">{metric.value}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Bar Chart - Chats vs Leads */}
            <div className="lg:col-span-2 p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
              <h3 className="text-lg font-semibold text-foreground mb-6">Chats e Leads por Dia</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData.dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="date" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="chats" fill="#06B6D4" name="Chats" />
                  <Bar dataKey="leads" fill="#8B5CF6" name="Leads" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart - Voice Usage */}
            <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
              <h3 className="text-lg font-semibold text-foreground mb-6">Uso de Voz</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line Chart - Conversions Trend */}
          <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
            <h3 className="text-lg font-semibold text-foreground mb-6">Tendência de Conversões</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="conversions"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ fill: '#10B981', r: 4 }}
                  name="Conversões"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* ROI Summary */}
          <div className="mt-12 p-8 rounded-lg border border-muted-foreground/10 bg-gradient-to-r from-cyan-500/10 to-blue-500/10">
            <h3 className="text-2xl font-bold text-foreground mb-6">Resumo de ROI</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-muted-foreground mb-2">Custo Médio por Lead</p>
                <p className="text-3xl font-bold text-cyan-400">$12.50</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-2">Valor Médio por Conversão</p>
                <p className="text-3xl font-bold text-green-400">$2,450</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-2">ROI Estimado</p>
                <p className="text-3xl font-bold text-purple-400">196x</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
