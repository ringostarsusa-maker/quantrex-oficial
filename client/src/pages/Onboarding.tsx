/**
 * Onboarding Page - Setup Wizard para Novos Clientes
 * 5 steps: Nome/Email → Google OAuth → Gmail → Stripe → Resumo
 */

import { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle2, Mail, CreditCard } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { GoogleLoginButton } from '@/components/GoogleLoginButton';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { toast } from 'sonner';

interface OnboardingData {
  name: string;
  email: string;
  company: string;
  googleConnected: boolean;
  gmailConnected: boolean;
  stripeConnected: boolean;
}

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<OnboardingData>({
    name: '',
    email: '',
    company: '',
    googleConnected: false,
    gmailConnected: false,
    stripeConnected: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGoogleSuccess = (email: string, name: string) => {
    setFormData(prev => ({
      ...prev,
      email,
      name,
      googleConnected: true,
    }));
    toast.success('Google conectado com sucesso!');
    setTimeout(() => setStep(3), 1000);
  };

  const handleGmailConnect = async () => {
    setLoading(true);
    try {
      // Simular conexão com Gmail (em produção, usar OAuth)
      await new Promise(resolve => setTimeout(resolve, 1500));
      setFormData(prev => ({ ...prev, gmailConnected: true }));
      toast.success('Gmail conectado com sucesso!');
      setTimeout(() => setStep(4), 1000);
    } catch (error) {
      toast.error('Erro ao conectar Gmail');
    } finally {
      setLoading(false);
    }
  };

  const handleStripeConnect = async () => {
    setLoading(true);
    try {
      // Simular conexão com Stripe (em produção, usar OAuth)
      await new Promise(resolve => setTimeout(resolve, 1500));
      setFormData(prev => ({ ...prev, stripeConnected: true }));
      toast.success('Stripe conectado com sucesso!');
      setTimeout(() => setStep(5), 1000);
    } catch (error) {
      toast.error('Erro ao conectar Stripe');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.company) {
        toast.error('Preencha todos os campos');
        return;
      }
      setStep(2);
    } else if (step === 2 && !formData.googleConnected) {
      toast.error('Conecte com Google primeiro');
      return;
    } else if (step === 3 && !formData.gmailConnected) {
      toast.error('Conecte com Gmail primeiro');
      return;
    } else if (step === 4 && !formData.stripeConnected) {
      toast.error('Conecte com Stripe primeiro');
      return;
    } else if (step < 5) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      // Salvar dados no banco de dados
      const response = await fetch('/api/onboarding/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Erro ao completar onboarding');

      toast.success('Onboarding completo! Redirecionando...');
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1500);
    } catch (error) {
      toast.error('Erro ao completar onboarding');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'Informações Básicas', icon: '👤' },
    { number: 2, title: 'Google', icon: '🔐' },
    { number: 3, title: 'Gmail', icon: '📧' },
    { number: 4, title: 'Stripe', icon: '💳' },
    { number: 5, title: 'Resumo', icon: '✅' },
  ];

  return (
    <>
      <Header />
      <div className="min-h-screen bg-background pt-20 pb-20">
        <div className="container max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              {steps.map((s, idx) => (
                <div key={s.number} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step >= s.number
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50'
                        : 'bg-muted text-muted-foreground border border-muted-foreground/20'
                    }`}
                  >
                    {step > s.number ? '✓' : s.number}
                  </div>
                  {idx < steps.length - 1 && (
                    <div
                      className={`h-1 flex-1 mx-2 transition-all ${
                        step > s.number ? 'bg-cyan-500/50' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Step {step} de {steps.length}: {steps[step - 1].title}
            </p>
          </div>

          {/* Content */}
          <div className="p-8 rounded-lg border border-muted-foreground/10 bg-muted/30">
            {/* Step 1: Informações Básicas */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Bem-vindo à Quantrex! 👋</h2>
                  <p className="text-muted-foreground">Vamos configurar sua conta em 5 passos simples</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Seu Nome *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="João Silva"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Seu Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="joao@empresa.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Sua Empresa *
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Minha Empresa LTDA"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-muted-foreground/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Google OAuth */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Conectar com Google 🔐</h2>
                  <p className="text-muted-foreground">Isso permite que você faça login com sua conta Google</p>
                </div>

                <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-4">
                    Clique abaixo para conectar sua conta Google:
                  </p>
                  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ''}>
                    <GoogleLoginButton
                      onSuccess={handleGoogleSuccess}
                      onError={(error) => toast.error(error)}
                    />
                  </GoogleOAuthProvider>
                </div>

                {formData.googleConnected && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-green-300">Google conectado com sucesso!</span>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Gmail */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Conectar Gmail 📧</h2>
                  <p className="text-muted-foreground">Isso permite que Quantrex envie emails de follow-up</p>
                </div>

                <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-4">
                    Clique abaixo para autorizar Quantrex a enviar emails:
                  </p>
                  <button
                    onClick={handleGmailConnect}
                    disabled={loading || formData.gmailConnected}
                    className="w-full px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Mail className="w-5 h-5" />
                    {loading ? 'Conectando...' : formData.gmailConnected ? 'Gmail Conectado' : 'Conectar Gmail'}
                  </button>
                </div>

                {formData.gmailConnected && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-green-300">Gmail conectado com sucesso!</span>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Stripe */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Conectar Stripe 💳</h2>
                  <p className="text-muted-foreground">Isso permite que você receba pagamentos de clientes</p>
                </div>

                <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-4">
                    Clique abaixo para conectar sua conta Stripe:
                  </p>
                  <button
                    onClick={handleStripeConnect}
                    disabled={loading || formData.stripeConnected}
                    className="w-full px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    {loading ? 'Conectando...' : formData.stripeConnected ? 'Stripe Conectado' : 'Conectar Stripe'}
                  </button>
                </div>

                {formData.stripeConnected && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span className="text-sm text-green-300">Stripe conectado com sucesso!</span>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Resumo */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Tudo Pronto! ✅</h2>
                  <p className="text-muted-foreground">Aqui está um resumo da sua configuração</p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg border border-muted-foreground/10">
                    <p className="text-sm text-muted-foreground mb-1">Nome</p>
                    <p className="text-lg font-semibold text-foreground">{formData.name}</p>
                  </div>

                  <div className="p-4 bg-muted/50 rounded-lg border border-muted-foreground/10">
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="text-lg font-semibold text-foreground">{formData.email}</p>
                  </div>

                  <div className="p-4 bg-muted/50 rounded-lg border border-muted-foreground/10">
                    <p className="text-sm text-muted-foreground mb-1">Empresa</p>
                    <p className="text-lg font-semibold text-foreground">{formData.company}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                      <CheckCircle2 className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <p className="text-xs text-green-300">Google</p>
                    </div>
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                      <CheckCircle2 className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <p className="text-xs text-green-300">Gmail</p>
                    </div>
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                      <CheckCircle2 className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <p className="text-xs text-green-300">Stripe</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <p className="text-sm text-cyan-300">
                    🎉 Seu primeiro lead chegará em até 1 hora! Você receberá um email quando isso acontecer.
                  </p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrevious}
                disabled={step === 1 || loading}
                className="flex-1 px-6 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Voltar
              </button>

              {step < 5 ? (
                <button
                  onClick={handleNext}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Próximo
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/50 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? 'Finalizando...' : 'Começar'}
                  <CheckCircle2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
