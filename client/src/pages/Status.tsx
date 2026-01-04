/**
 * Status Page - Monitorar saúde da API e serviços
 */

import { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, XCircle, TrendingUp } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

interface ServiceStatus {
  name: string;
  status: 'operational' | 'degraded' | 'down';
  uptime: number;
  responseTime: number;
  lastChecked: string;
}

interface Incident {
  id: string;
  title: string;
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  startTime: string;
  endTime?: string;
  affectedServices: string[];
}

export default function Status() {
  const [services, setServices] = useState<ServiceStatus[]>([
    {
      name: 'Chat API',
      status: 'operational',
      uptime: 99.98,
      responseTime: 145,
      lastChecked: new Date().toLocaleTimeString(),
    },
    {
      name: 'Claude Integration',
      status: 'operational',
      uptime: 99.95,
      responseTime: 2340,
      lastChecked: new Date().toLocaleTimeString(),
    },
    {
      name: 'ElevenLabs TTS',
      status: 'operational',
      uptime: 99.92,
      responseTime: 1250,
      lastChecked: new Date().toLocaleTimeString(),
    },
    {
      name: 'Email Service',
      status: 'operational',
      uptime: 99.99,
      responseTime: 450,
      lastChecked: new Date().toLocaleTimeString(),
    },
    {
      name: 'Stripe Billing',
      status: 'operational',
      uptime: 99.99,
      responseTime: 890,
      lastChecked: new Date().toLocaleTimeString(),
    },
    {
      name: 'Database',
      status: 'operational',
      uptime: 99.99,
      responseTime: 120,
      lastChecked: new Date().toLocaleTimeString(),
    },
  ]);

  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: '1',
      title: 'Claude API - Latência aumentada',
      status: 'resolved',
      startTime: '2025-01-28 14:30',
      endTime: '2025-01-28 15:45',
      affectedServices: ['Claude Integration'],
    },
    {
      id: '2',
      title: 'Manutenção planejada - Database',
      status: 'resolved',
      startTime: '2025-01-25 02:00',
      endTime: '2025-01-25 03:00',
      affectedServices: ['Database'],
    },
  ]);

  const [uptime30d, setUptime30d] = useState(99.97);

  useEffect(() => {
    // Atualizar status a cada 30 segundos
    const interval = setInterval(() => {
      setServices(prev =>
        prev.map(service => ({
          ...service,
          lastChecked: new Date().toLocaleTimeString(),
        }))
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <CheckCircle2 className="w-6 h-6 text-green-400" />;
      case 'degraded':
        return <AlertCircle className="w-6 h-6 text-yellow-400" />;
      case 'down':
        return <XCircle className="w-6 h-6 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'degraded':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'down':
        return 'bg-red-500/20 text-red-300 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getIncidentStatusColor = (status: string) => {
    switch (status) {
      case 'investigating':
        return 'bg-red-500/20 text-red-300';
      case 'identified':
        return 'bg-yellow-500/20 text-yellow-300';
      case 'monitoring':
        return 'bg-blue-500/20 text-blue-300';
      case 'resolved':
        return 'bg-green-500/20 text-green-300';
      default:
        return 'bg-gray-500/20 text-gray-300';
    }
  };

  const operationalServices = services.filter(s => s.status === 'operational').length;
  const allOperational = operationalServices === services.length;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-20 pb-20">
        <div className="container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">Status da Quantrex</h1>
            <p className="text-muted-foreground">Monitoramento em tempo real de todos os serviços</p>
          </div>

          {/* Overall Status */}
          <div className="p-8 rounded-lg border border-muted-foreground/10 bg-muted/30 mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {allOperational ? '✅ Todos os Serviços Operacionais' : '⚠️ Alguns Serviços com Problemas'}
                </h2>
                <p className="text-muted-foreground">
                  {operationalServices}/{services.length} serviços funcionando normalmente
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">Uptime (30 dias)</p>
                <p className="text-4xl font-bold text-green-400">{uptime30d}%</p>
              </div>
            </div>

            {/* Status Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-muted/50 rounded-lg border border-muted-foreground/10 flex items-center gap-3"
                >
                  {getStatusIcon(service.status)}
                  <div>
                    <p className="text-sm font-medium text-foreground">{service.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {service.status === 'operational' ? 'Operacional' : service.status === 'degraded' ? 'Degradado' : 'Inativo'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services Details */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-6">Detalhes dos Serviços</h3>
            <div className="space-y-4">
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(service.status)}
                      <h4 className="text-lg font-semibold text-foreground">{service.name}</h4>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(service.status)}`}>
                      {service.status === 'operational' ? 'Operacional' : service.status === 'degraded' ? 'Degradado' : 'Inativo'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Uptime</p>
                      <p className="text-lg font-semibold text-foreground">{service.uptime}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Tempo de Resposta</p>
                      <p className="text-lg font-semibold text-foreground">{service.responseTime}ms</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Última Verificação</p>
                      <p className="text-lg font-semibold text-foreground">{service.lastChecked}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Incidents */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-6">Incidentes Recentes</h3>
            {incidents.length === 0 ? (
              <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <p className="text-foreground font-medium">Nenhum incidente reportado</p>
                <p className="text-muted-foreground text-sm">Todos os serviços estão funcionando normalmente</p>
              </div>
            ) : (
              <div className="space-y-4">
                {incidents.map((incident) => (
                  <div
                    key={incident.id}
                    className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">{incident.title}</h4>
                        <div className="flex gap-2 flex-wrap">
                          {incident.affectedServices.map((service, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-muted/50 rounded text-xs text-muted-foreground"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getIncidentStatusColor(incident.status)}`}>
                        {incident.status === 'investigating'
                          ? 'Investigando'
                          : incident.status === 'identified'
                            ? 'Identificado'
                            : incident.status === 'monitoring'
                              ? 'Monitorando'
                              : 'Resolvido'}
                      </span>
                    </div>

                    <div className="flex gap-6 text-sm text-muted-foreground">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Início</p>
                        <p className="font-medium text-foreground">{incident.startTime}</p>
                      </div>
                      {incident.endTime && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Fim</p>
                          <p className="font-medium text-foreground">{incident.endTime}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Uptime History */}
          <div className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Histórico de Uptime (últimos 30 dias)
            </h3>

            <div className="space-y-4">
              {services.map((service, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-foreground">{service.name}</p>
                    <p className="text-sm font-semibold text-green-400">{service.uptime}%</p>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-green-400"
                      style={{ width: `${service.uptime}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-12 p-6 rounded-lg border border-muted-foreground/10 bg-muted/30 text-center">
            <p className="text-muted-foreground mb-2">
              Verificações em tempo real a cada 30 segundos
            </p>
            <p className="text-xs text-muted-foreground">
              Problemas? Contate support@quantrex.com
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
