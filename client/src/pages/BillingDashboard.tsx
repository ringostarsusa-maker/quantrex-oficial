/**
 * Billing Dashboard - Stripe invoices, Claude consumption, Revenue trends
 */

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { trpc } from '@/lib/trpc';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, FileText, Zap } from 'lucide-react';

export default function BillingDashboard() {
  const [stripeCustomerId, setStripeCustomerId] = useState('');
  
  // Buscar métricas de billing
  const { data: metrics, isLoading } = trpc.billing.getMonthlyUsage.useQuery(undefined, {
    enabled: true,
  });

  // Buscar trial status
  const { data: trialStatus } = trpc.billing.getTrialStatus.useQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto"></div>
            <p className="mt-4 text-slate-400">Carregando dados de faturamento...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Preparar dados para gráficos
  const revenueData = metrics?.byService?.map((service: any) => ({
    name: service.service,
    revenue: service.costFinal,
    base: service.costBase,
  })) || [];

  // Dados de tendência (simulado)
  const trendData = [
    { month: 'Jan', revenue: 1200, usage: 400 },
    { month: 'Feb', revenue: 1900, usage: 600 },
    { month: 'Mar', revenue: 1500, usage: 500 },
    { month: 'Apr', revenue: 2200, usage: 700 },
    { month: 'May', revenue: 2800, usage: 900 },
    { month: 'Jun', revenue: 3400, usage: 1100 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Título */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Billing Dashboard</h1>
          <p className="text-slate-400">Acompanhe suas faturas, consumo de Claude e receita mensal</p>
        </div>

        {/* Cards de Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Total Revenue */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 font-medium">Total Revenue</h3>
              <DollarSign className="w-6 h-6 text-cyan-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              ${metrics?.totalCostFinal?.toFixed(2) || '0.00'}
            </p>
            <p className="text-sm text-slate-400 mt-2">
              Base: ${metrics?.totalCostBase?.toFixed(2) || '0.00'}
            </p>
          </div>

          {/* Total Invoices */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 font-medium">Total Invoices</h3>
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-white">{metrics?.logCount || 0}</p>
            <p className="text-sm text-slate-400 mt-2">API calls this month</p>
          </div>

          {/* Markup */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 font-medium">Markup</h3>
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-white">{metrics?.markupPercent || 0}%</p>
            <p className="text-sm text-slate-400 mt-2">
              +${metrics?.totalMarkup?.toFixed(2) || '0.00'} profit
            </p>
          </div>

          {/* Trial Status */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-400 font-medium">Trial Status</h3>
              <Zap className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              {trialStatus?.daysRemaining || 0}
            </p>
            <p className="text-sm text-slate-400 mt-2">
              {trialStatus?.trialActive ? 'Days remaining' : 'Trial ended'}
            </p>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Revenue by Service */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-6">Revenue by Service</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#f1f5f9' }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="#06b6d4" name="Final Revenue" />
                <Bar dataKey="base" fill="#64748b" name="Base Cost" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue Trend */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-6">Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#f1f5f9' }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} name="Revenue" />
                <Line type="monotone" dataKey="usage" stroke="#10b981" strokeWidth={2} name="API Usage" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown by Service */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
          <h2 className="text-xl font-bold text-white mb-6">Usage Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400 font-medium">Service</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Count</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Base Cost</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Final Cost</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-medium">Markup</th>
                </tr>
              </thead>
              <tbody>
                {metrics?.byService?.map((service: any, idx: number) => (
                  <tr key={idx} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                    <td className="py-3 px-4 text-white font-medium capitalize">{service.service}</td>
                    <td className="py-3 px-4 text-right text-slate-300">{service.count}</td>
                    <td className="py-3 px-4 text-right text-slate-300">${service.costBase.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right text-cyan-400 font-medium">${service.costFinal.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right text-green-400">
                      +${(service.costFinal - service.costBase).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
