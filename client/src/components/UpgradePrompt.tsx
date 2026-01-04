import { useDemoMode } from '@/contexts/DemoModeContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  CheckCircle2,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  Mail,
  Calendar,
  Database,
  CreditCard,
  MessageSquare,
} from 'lucide-react';

const integrations = [
  { icon: Mail, name: 'Gmail', description: 'Sincronize seus emails' },
  { icon: Calendar, name: 'Google Calendar', description: 'Suas reunioes' },
  { icon: Database, name: 'CRM', description: 'HubSpot, Salesforce, etc' },
  { icon: CreditCard, name: 'Stripe', description: 'Pagamentos reais' },
  { icon: MessageSquare, name: 'WhatsApp', description: 'Atendimento ao cliente' },
];

const benefits = [
  { icon: Zap, text: 'Dados em tempo real do seu negocio' },
  { icon: Shield, text: 'Seguranca de nivel empresarial' },
  { icon: Clock, text: 'Configuracao em menos de 5 minutos' },
];

export function UpgradePrompt() {
  const { showUpgradePrompt, setShowUpgradePrompt, enableDemoMode } = useDemoMode();

  const handleContinueDemo = () => {
    enableDemoMode();
    setShowUpgradePrompt(false);
  };

  const handleUpgrade = () => {
    setShowUpgradePrompt(false);
    window.location.href = '/dashboard/integrations';
  };

  const handleScheduleDemo = () => {
    setShowUpgradePrompt(false);
    window.location.href = '/qualify';
  };

  return (
    <Dialog open={showUpgradePrompt} onOpenChange={setShowUpgradePrompt}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500" />
            Pronto para usar seus dados reais?
          </DialogTitle>
          <DialogDescription className="text-base">
            Voce experimentou a Quantrex com dados de demonstracao. 
            Agora conecte suas ferramentas e veja insights reais do seu negocio.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <h4 className="font-medium mb-3">Conecte suas ferramentas:</h4>
            <div className="grid grid-cols-5 gap-3">
              {integrations.map((integration) => (
                <Card key={integration.name} className="text-center hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-3">
                    <integration.icon className="w-6 h-6 mx-auto mb-1 text-blue-600" />
                    <p className="text-xs font-medium">{integration.name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
            <h4 className="font-medium mb-3">Por que conectar dados reais?</h4>
            <div className="space-y-2">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={handleContinueDemo}
            className="sm:mr-auto"
          >
            Continuar no Demo
          </Button>
          <Button
            variant="outline"
            onClick={handleScheduleDemo}
          >
            Agendar Demonstracao
          </Button>
          <Button onClick={handleUpgrade} className="bg-gradient-to-r from-blue-600 to-indigo-600">
            Conectar Agora
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
