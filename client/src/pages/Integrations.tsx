// Quantrex LLC - Integrations Page
// Design: Grid de cards de integrações com status e configuração

import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plug,
  Plus,
  Settings,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';

// Integration types with their icons and colors
const integrationTypes = {
  google_analytics: {
    name: 'Google Analytics',
    icon: '/images/integrations/google-analytics.svg',
    color: 'bg-orange-50 border-orange-200',
    description: 'Rastreie visitantes, sessões e comportamento do usuário',
  },
  meta_ads: {
    name: 'Meta Ads',
    icon: '/images/integrations/meta.svg',
    color: 'bg-blue-50 border-blue-200',
    description: 'Gerencie campanhas do Facebook e Instagram',
  },
  google_ads: {
    name: 'Google Ads',
    icon: '/images/integrations/google-ads.svg',
    color: 'bg-yellow-50 border-yellow-200',
    description: 'Acompanhe performance de campanhas de busca e display',
  },
  hubspot: {
    name: 'HubSpot',
    icon: '/images/integrations/hubspot.svg',
    color: 'bg-orange-50 border-orange-200',
    description: 'Sincronize leads, contatos e pipeline de vendas',
  },
  salesforce: {
    name: 'Salesforce',
    icon: '/images/integrations/salesforce.svg',
    color: 'bg-blue-50 border-blue-200',
    description: 'Integre seu CRM e dados de vendas',
  },
  linkedin_ads: {
    name: 'LinkedIn Ads',
    icon: '/images/integrations/linkedin.svg',
    color: 'bg-blue-50 border-blue-200',
    description: 'Campanhas B2B e geração de leads profissionais',
  },
  tiktok_ads: {
    name: 'TikTok Ads',
    icon: '/images/integrations/tiktok.svg',
    color: 'bg-gray-50 border-gray-200',
    description: 'Alcance audiências jovens com vídeos curtos',
  },
  shopify: {
    name: 'Shopify',
    icon: '/images/integrations/shopify.svg',
    color: 'bg-green-50 border-green-200',
    description: 'Sincronize pedidos, produtos e receita',
  },
  stripe: {
    name: 'Stripe',
    icon: '/images/integrations/stripe.svg',
    color: 'bg-purple-50 border-purple-200',
    description: 'Acompanhe pagamentos e receita recorrente',
  },
};

// Mock connected integrations
const connectedIntegrations = [
  {
    id: 1,
    type: 'google_analytics',
    name: 'GA4 - Site Principal',
    status: 'active',
    lastSync: '2024-01-15T10:30:00',
    syncFrequency: 'hourly',
    metrics: { sessions: '12.4K', users: '8.2K' },
  },
  {
    id: 2,
    type: 'meta_ads',
    name: 'Meta Ads - Campanha Q1',
    status: 'active',
    lastSync: '2024-01-15T10:00:00',
    syncFrequency: 'daily',
    metrics: { spend: 'R$5.2K', leads: '156' },
  },
  {
    id: 3,
    type: 'hubspot',
    name: 'HubSpot CRM',
    status: 'error',
    lastSync: '2024-01-14T18:00:00',
    syncFrequency: 'realtime',
    errorMessage: 'Token de acesso expirado',
    metrics: { contacts: '2.3K', deals: '45' },
  },
];

// Available integrations to add
const availableIntegrations = Object.entries(integrationTypes).filter(
  ([key]) => !connectedIntegrations.some(i => i.type === key)
);

export default function Integrations() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>('');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Ativo
          </Badge>
        );
      case 'error':
        return (
          <Badge className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100">
            <AlertCircle className="w-3 h-3 mr-1" />
            Erro
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100">
            <Clock className="w-3 h-3 mr-1" />
            Pendente
          </Badge>
        );
      default:
        return null;
    }
  };

  const formatLastSync = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Há poucos minutos';
    if (diffHours < 24) return `Há ${diffHours}h`;
    return `Há ${Math.floor(diffHours / 24)} dias`;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Integrações</h1>
            <p className="text-gray-500 mt-1">Conecte suas fontes de dados para análise unificada</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4" />
                Nova Integração
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Adicionar Integração</DialogTitle>
                <DialogDescription>
                  Selecione uma plataforma para conectar ao Quantrex
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-3 py-4">
                {availableIntegrations.map(([key, info]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedType(key)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedType === key
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                        <Plug className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{info.name}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {selectedType && (
                <div className="space-y-4 pt-4 border-t">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome da conexão</Label>
                    <Input 
                      id="name" 
                      placeholder={`Ex: ${integrationTypes[selectedType as keyof typeof integrationTypes]?.name} - Principal`}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequência de sincronização</Label>
                    <Select defaultValue="daily">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="realtime">Tempo real</SelectItem>
                        <SelectItem value="hourly">A cada hora</SelectItem>
                        <SelectItem value="daily">Diariamente</SelectItem>
                        <SelectItem value="weekly">Semanalmente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={!selectedType}
                >
                  Conectar
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Connected Integrations */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Conectadas ({connectedIntegrations.length})</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {connectedIntegrations.map((integration) => {
              const typeInfo = integrationTypes[integration.type as keyof typeof integrationTypes];
              
              return (
                <Card key={integration.id} className={`relative overflow-hidden ${integration.status === 'error' ? 'border-red-200' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl ${typeInfo?.color || 'bg-gray-50'} border flex items-center justify-center`}>
                          <Plug className="w-6 h-6 text-gray-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{integration.name}</h3>
                            {getStatusBadge(integration.status)}
                          </div>
                          <p className="text-sm text-gray-500 mt-1">{typeInfo?.name}</p>
                          
                          {integration.status === 'error' && integration.errorMessage && (
                            <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                              <AlertCircle className="w-4 h-4" />
                              {integration.errorMessage}
                            </p>
                          )}
                          
                          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <RefreshCw className="w-3 h-3" />
                              {formatLastSync(integration.lastSync)}
                            </span>
                            <span>•</span>
                            <span>
                              {integration.syncFrequency === 'realtime' ? 'Tempo real' :
                               integration.syncFrequency === 'hourly' ? 'A cada hora' :
                               integration.syncFrequency === 'daily' ? 'Diariamente' : 'Semanalmente'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Switch checked={integration.status === 'active'} />
                      </div>
                    </div>
                    
                    {/* Metrics Preview */}
                    {integration.metrics && (
                      <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
                        {Object.entries(integration.metrics).map(([key, value]) => (
                          <div key={key}>
                            <p className="text-xs text-gray-500 capitalize">{key}</p>
                            <p className="text-lg font-semibold text-gray-900">{value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Actions */}
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <Settings className="w-4 h-4" />
                        Configurar
                      </Button>
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <RefreshCw className="w-4 h-4" />
                        Sincronizar
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 ml-auto">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Available Integrations */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Disponíveis</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableIntegrations.map(([key, info]) => (
              <Card key={key} className="hover:border-blue-200 transition-colors cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${info.color} border flex items-center justify-center`}>
                      <Plug className="w-6 h-6 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {info.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">{info.description}</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4 gap-2 group-hover:border-blue-200 group-hover:text-blue-600"
                    onClick={() => {
                      setSelectedType(key);
                      setIsAddDialogOpen(true);
                    }}
                  >
                    <Plus className="w-4 h-4" />
                    Conectar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
