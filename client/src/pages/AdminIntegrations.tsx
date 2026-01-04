/**
 * Admin Integrations - Conectar Slack, Discord, Zapier
 */

import { useState } from 'react';
import { Check, Link2, AlertCircle, Copy } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { toast } from 'sonner';

interface Integration {
  id: string;
  name: string;
  icon: string;
  description: string;
  connected: boolean;
  webhookUrl?: string;
  lastSync?: string;
}

export default function AdminIntegrations() {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 'slack',
      name: 'Slack',
      icon: '💬',
      description: 'Receba notificações de leads hot no Slack',
      connected: false,
    },
    {
      id: 'discord',
      name: 'Discord',
      icon: '🎮',
      description: 'Receba notificações de leads hot no Discord',
      connected: false,
    },
    {
      id: 'zapier',
      name: 'Zapier',
      icon: '⚡',
      description: 'Conecte com 1000+ apps (Gmail, Airtable, etc)',
      connected: false,
    },
    {
      id: 'airtable',
      name: 'Airtable',
      icon: '📊',
      description: 'Sincronize leads automaticamente com Airtable',
      connected: true,
      lastSync: '2025-01-30 10:30',
    },
  ]);

  const [showWebhookForm, setShowWebhookForm] = useState<string | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');

  const handleConnectIntegration = (integrationId: string) => {
    if (integrationId === 'zapier') {
      window.open('https://zapier.com/apps/quantrex', '_blank');
      return;
    }

    setShowWebhookForm(integrationId);
  };

  const handleSaveWebhook = (integrationId: string) => {
    if (!webhookUrl.trim()) {
      toast.error('URL do webhook é obrigatória');
      return;
    }

    setIntegrations(prev =>
      prev.map(int =>
        int.id === integrationId
          ? { ...int, connected: true, webhookUrl, lastSync: new Date().toLocaleString() }
          : int
      )
    );

    toast.success(`${integrations.find(i => i.id === integrationId)?.name} conectado com sucesso!`);
    setWebhookUrl('');
    setShowWebhookForm(null);
  };

  const handleDisconnect = (integrationId: string) => {
    setIntegrations(prev =>
      prev.map(int =>
        int.id === integrationId
          ? { ...int, connected: false, webhookUrl: undefined, lastSync: undefined }
          : int
      )
    );
    toast.success('Integração desconectada');
  };

  const handleCopyWebhookUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('URL copiada para a área de transferência');
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-20 pb-20">
        <div className="container max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">Integrações</h1>
            <p className="text-muted-foreground">Conecte Quantrex com suas ferramentas favoritas</p>
          </div>

          {/* Info */}
          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-start gap-3 mb-8">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-blue-300 mb-1">Como funciona</p>
              <p className="text-sm text-blue-300/80">
                Quando um lead é qualificado, Quantrex envia uma notificação para suas integrações conectadas.
              </p>
            </div>
          </div>

          {/* Integrations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {integrations.map((integration) => (
              <div
                key={integration.id}
                className="p-6 rounded-lg border border-muted-foreground/10 bg-muted/30"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{integration.icon}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{integration.name}</h3>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                    </div>
                  </div>
                  {integration.connected && (
                    <Check className="w-6 h-6 text-green-400 flex-shrink-0" />
                  )}
                </div>

                {integration.connected ? (
                  <div className="space-y-3">
                    {integration.lastSync && (
                      <p className="text-xs text-muted-foreground">
                        Última sincronização: {integration.lastSync}
                      </p>
                    )}

                    {integration.webhookUrl && (
                      <div className="p-3 bg-muted/50 rounded-lg border border-muted-foreground/10 flex items-center justify-between">
                        <code className="text-xs text-muted-foreground truncate">
                          {integration.webhookUrl.substring(0, 30)}...
                        </code>
                        <button
                          onClick={() => handleCopyWebhookUrl(integration.webhookUrl!)}
                          className="p-1 hover:bg-muted rounded transition-colors"
                        >
                          <Copy className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </div>
                    )}

                    <button
                      onClick={() => handleDisconnect(integration.id)}
                      className="w-full px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/50 rounded-lg font-medium transition-colors"
                    >
                      Desconectar
                    </button>
                  </div>
                ) : showWebhookForm === integration.id ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Cole a URL do webhook aqui..."
                      value={webhookUrl}
                      onChange={(e) => setWebhookUrl(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500 text-sm"
                    />

                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <p className="text-xs text-yellow-300">
                        {integration.id === 'slack'
                          ? 'Crie um webhook no Slack: https://api.slack.com/messaging/webhooks'
                          : integration.id === 'discord'
                            ? 'Crie um webhook no Discord: Configurações → Webhooks'
                            : ''}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSaveWebhook(integration.id)}
                        className="flex-1 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/50 rounded-lg font-medium transition-colors"
                      >
                        Conectar
                      </button>
                      <button
                        onClick={() => {
                          setShowWebhookForm(null);
                          setWebhookUrl('');
                        }}
                        className="flex-1 px-4 py-2 bg-muted hover:bg-muted/80 text-foreground border border-muted-foreground/20 rounded-lg font-medium transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => handleConnectIntegration(integration.id)}
                    className="w-full px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Link2 className="w-4 h-4" />
                    Conectar
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="mt-12 p-6 rounded-lg border border-muted-foreground/10 bg-muted/30">
            <h3 className="text-lg font-semibold text-foreground mb-4">Em Breve</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Salesforce', 'HubSpot', 'Pipedrive', 'Teams'].map((app) => (
                <div
                  key={app}
                  className="p-4 rounded-lg border border-muted-foreground/20 bg-muted/50 text-center opacity-50"
                >
                  <p className="text-sm text-muted-foreground">{app}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
