/**
 * Welcome Dashboard - Página de boas-vindas após login
 * Mostra onboarding visual com 3 passos, dados REAIS e achievements
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/_core/hooks/useAuth';
import { useUserStats } from '@/hooks/useUserStats';
import { useStreaks } from '@/hooks/useStreaks';
import { useLocation } from 'wouter';
import { useAchievementNotifications } from '@/hooks/useAchievementNotifications';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AchievementBadges, Achievement } from '@/components/AchievementBadges';
import {
  MessageCircle,
  Target,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  DollarSign,
  TrendingUpIcon,
  Loader2,
  Flame,
  Crown,
} from 'lucide-react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

// Demo data para gráfico
const demoChartData = [
  { day: 'Seg', leads: 12, conversions: 3 },
  { day: 'Ter', leads: 18, conversions: 5 },
  { day: 'Qua', leads: 15, conversions: 4 },
  { day: 'Qui', leads: 22, conversions: 6 },
  { day: 'Sex', leads: 28, conversions: 8 },
  { day: 'Sab', leads: 10, conversions: 2 },
  { day: 'Dom', leads: 8, conversions: 1 },
];

const onboardingSteps = [
  {
    id: 1,
    title: 'Converse com Oliver',
    description: 'Comece a conversar com nosso assistente IA para qualificar leads automaticamente',
    icon: MessageCircle,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-500/10',
    route: '/dashboard/chat',
    action: 'Abrir Chat',
  },
  {
    id: 2,
    title: 'Qualifique seus Leads',
    description: 'Preencha o formulário de qualificação para pontuar e priorizar seus leads',
    icon: Target,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
    route: '/qualify',
    action: 'Qualificar Leads',
  },
  {
    id: 3,
    title: 'Veja seus Resultados',
    description: 'Acompanhe métricas em tempo real e veja o ROI da sua automação',
    icon: TrendingUp,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    route: '/analytics',
    action: 'Ver Analytics',
  },
];

export default function WelcomeDashboard() {
  const { checkAndNotifyNewAchievements } = useAchievementNotifications();
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true });
  const { stats, loading: statsLoading } = useUserStats();
  const { streak, getStreakStatus } = useStreaks();
  const [, setLocation] = useLocation();
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  // Simular progresso do onboarding
  useEffect(() => {
    const saved = localStorage.getItem('onboardingProgress');
    if (saved) {
      setCompletedSteps(JSON.parse(saved));
    }
  }, []);

  // Inicializar achievements
  useEffect(() => {
    setAchievements([
      {
        id: 'first-chat',
        name: 'Primeira Conversa',
        description: 'Teve sua primeira conversa com Oliver',
        icon: <MessageCircle className="w-4 h-4" />,
        color: 'bg-cyan-500/20 text-cyan-500 border-cyan-500/50',
        unlocked: completedSteps.includes(1),
      },
      {
        id: 'first-lead',
        name: 'Primeiro Lead',
        description: 'Qualificou seu primeiro lead',
        icon: <Target className="w-4 h-4" />,
        color: 'bg-purple-500/20 text-purple-500 border-purple-500/50',
        unlocked: stats?.totalLeads ? stats.totalLeads > 0 : false,
      },
      {
        id: 'five-leads',
        name: 'Cinco Leads',
        description: 'Qualificou 5 leads',
        icon: <Zap className="w-4 h-4" />,
        color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
        unlocked: stats?.totalLeads ? stats.totalLeads >= 5 : false,
      },
      {
        id: 'first-conversion',
        name: 'Primeira Conversão',
        description: 'Converteu seu primeiro lead',
        icon: <TrendingUp className="w-4 h-4" />,
        color: 'bg-green-500/20 text-green-500 border-green-500/50',
        unlocked: stats?.conversions ? stats.conversions > 0 : false,
      },
      {
        id: 'hot-lead',
        name: 'Lead Hot',
        description: 'Qualificou um lead com score 80+',
        icon: <Flame className="w-4 h-4" />,
        color: 'bg-red-500/20 text-red-500 border-red-500/50',
        unlocked: stats?.averageScore ? stats.averageScore >= 80 : false,
      },
      {
        id: 'power-user',
        name: 'Power User',
        description: 'Qualificou 50 leads',
        icon: <Crown className="w-4 h-4" />,
        color: 'bg-amber-500/20 text-amber-500 border-amber-500/50',
        unlocked: stats?.totalLeads ? stats.totalLeads >= 50 : false,
      },
    ]);
  }, [stats, completedSteps]);

  const handleStepClick = (route: string, stepId: number) => {
    const newCompleted = [...completedSteps, stepId];
    setCompletedSteps(newCompleted);
    localStorage.setItem('onboardingProgress', JSON.stringify(newCompleted));
    setLocation(route);
  };

  if (authLoading || statsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
            <p className="text-muted-foreground">Carregando seus dados...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const firstName = user?.email?.split('@')[0] || 'Usuário';
  
  // Usar dados reais ou valores padrão
  const totalLeads = stats?.totalLeads || 0;
  const conversions = stats?.conversions || 0;
  const conversionRate = stats?.conversionRate || 0;
  const estimatedSavings = stats?.estimatedSavings || 0;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Bem-vindo, {firstName}! 👋
          </h1>
          <p className="text-lg text-muted-foreground">
            {totalLeads > 0 
              ? `Você tem ${totalLeads} leads qualificados. Vamos continuar crescendo!`
              : 'Pronto para revolucionar sua qualificação de leads com IA?'}
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <Card className="border-border bg-background/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Leads Totais</p>
                  <p className="text-3xl font-bold text-foreground">{totalLeads}</p>
                </div>
                <Users className="w-8 h-8 text-cyan-500 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-background/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Conversões</p>
                  <p className="text-3xl font-bold text-foreground">{conversions}</p>
                </div>
                <CheckCircle2 className="w-8 h-8 text-green-500 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-background/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Taxa Conversão</p>
                  <p className="text-3xl font-bold text-foreground">{conversionRate.toFixed(1)}%</p>
                </div>
                <TrendingUpIcon className="w-8 h-8 text-purple-500 opacity-50" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-background/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Economia</p>
                  <p className="text-3xl font-bold text-green-500">
                    R$ {(estimatedSavings / 1000).toFixed(1)}k
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-green-500 opacity-50" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Onboarding Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-4">Próximos Passos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {onboardingSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = completedSteps.includes(step.id);

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                >
                  <Card className={`border-border bg-background/50 backdrop-blur cursor-pointer hover:border-cyan-500/50 transition-all ${isCompleted ? 'border-green-500/50' : ''}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className={`p-3 rounded-lg ${step.bgColor}`}>
                          <Icon className={`w-6 h-6 ${step.color}`} />
                        </div>
                        {isCompleted && (
                          <Badge className="bg-green-500/20 text-green-500 border-green-500/50">
                            ✓ Concluído
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="mt-4">{step.title}</CardTitle>
                      <CardDescription>{step.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button
                        onClick={() => handleStepClick(step.route, step.id)}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold"
                      >
                        {step.action}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Performance Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="border-border bg-background/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Performance da Semana</CardTitle>
              <CardDescription>Leads qualificados e conversões por dia</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsLineChart data={demoChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(0,255,255,0.3)',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="leads"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    dot={{ fill: '#06b6d4', r: 4 }}
                    name="Leads"
                  />
                  <Line
                    type="monotone"
                    dataKey="conversions"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ fill: '#10b981', r: 4 }}
                    name="Conversões"
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="border-border bg-background/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>
                Desbloqueie badges conforme você usa a plataforma
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AchievementBadges achievements={achievements} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="border-border bg-background/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Seu Progresso</CardTitle>
              <CardDescription>
                {completedSteps.length} de 3 passos concluídos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Progress
                value={(completedSteps.length / 3) * 100}
                className="h-2"
              />
              <p className="text-sm text-muted-foreground mt-4">
                {completedSteps.length === 3
                  ? '🎉 Parabéns! Você completou o onboarding. Agora comece a qualificar seus leads!'
                  : `Continue explorando. Você está ${Math.round((completedSteps.length / 3) * 100)}% do caminho!`}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
