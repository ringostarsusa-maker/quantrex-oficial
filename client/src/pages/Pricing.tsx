import { motion } from 'framer-motion';
import { Check, Loader2, AlertCircle, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStripeCheckout } from '@/hooks/useStripeCheckout';
import { useState, useMemo } from 'react';
import { toast } from 'sonner';

const pricingPlans = {
  pt: [
    {
      id: 'startup',
      name: 'Startup',
      price: 'R$ 299',
      period: '/mês',
      description: 'Para equipes pequenas começando com automação',
      features: [
        'Até 1.000 leads/mês',
        'Chat com Oliver',
        'Integração com Supabase',
        'Suporte por email',
        'Dashboard básico',
      ],
      cta: 'Começar Agora',
      highlighted: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 'R$ 899',
      period: '/mês',
      description: 'Para empresas em crescimento',
      features: [
        'Até 10.000 leads/mês',
        'Chat com Oliver + Voz',
        'Todos os conectores',
        'Suporte prioritário',
        'Dashboard avançado',
        'Relatórios customizados',
        'API access',
      ],
      cta: 'Começar Agora',
      highlighted: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Customizado',
      period: '',
      description: 'Para grandes corporações com necessidades específicas',
      features: [
        'Leads ilimitados',
        'Automação completa',
        'Integrações customizadas',
        'Suporte 24/7 dedicado',
        'SLA garantido',
        'Consultoria estratégica',
        'Treinamento da equipe',
      ],
      cta: 'Falar com Vendas',
      highlighted: false,
    },
  ],
  en: [
    {
      id: 'startup',
      name: 'Startup',
      price: '$99',
      period: '/month',
      description: 'For small teams starting with automation',
      features: [
        'Up to 1,000 leads/month',
        'Chat with Oliver',
        'Supabase integration',
        'Email support',
        'Basic dashboard',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '$299',
      period: '/month',
      description: 'For growing companies',
      features: [
        'Up to 10,000 leads/month',
        'Chat with Oliver + Voice',
        'All connectors',
        'Priority support',
        'Advanced dashboard',
        'Custom reports',
        'API access',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large corporations with specific needs',
      features: [
        'Unlimited leads',
        'Complete automation',
        'Custom integrations',
        '24/7 dedicated support',
        'Guaranteed SLA',
        'Strategic consulting',
        'Team training',
      ],
      cta: 'Talk to Sales',
      highlighted: false,
    },
  ],
  es: [
    {
      id: 'startup',
      name: 'Startup',
      price: '$99',
      period: '/mes',
      description: 'Para equipos pequeños que comienzan con automatización',
      features: [
        'Hasta 1.000 leads/mes',
        'Chat con Oliver',
        'Integración con Supabase',
        'Soporte por correo',
        'Panel básico',
      ],
      cta: 'Comenzar Ahora',
      highlighted: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '$299',
      period: '/mes',
      description: 'Para empresas en crecimiento',
      features: [
        'Hasta 10.000 leads/mes',
        'Chat con Oliver + Voz',
        'Todos los conectores',
        'Soporte prioritario',
        'Panel avanzado',
        'Reportes personalizados',
        'Acceso a API',
      ],
      cta: 'Comenzar Ahora',
      highlighted: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Personalizado',
      period: '',
      description: 'Para grandes corporaciones con necesidades específicas',
      features: [
        'Leads ilimitados',
        'Automatización completa',
        'Integraciones personalizadas',
        'Soporte 24/7 dedicado',
        'SLA garantizado',
        'Consultoría estratégica',
        'Capacitación del equipo',
      ],
      cta: 'Hablar con Ventas',
      highlighted: false,
    },
  ],
};

// Validação de email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default function Pricing() {
  const { language } = useLanguage();
  const plans = pricingPlans[language as keyof typeof pricingPlans] || pricingPlans.pt;
  const { handleCheckout, isLoading, error, clearError } = useStripeCheckout();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  // Validação em tempo real
  const isEmailValid = useMemo(() => {
    if (!email) return false;
    return isValidEmail(email);
  }, [email]);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError('');
    clearError();
  };

  const handlePlanClick = async (planId: 'startup' | 'professional' | 'enterprise') => {
    // Validar email
    if (!email) {
      setEmailError(
        language === 'pt'
          ? 'Por favor, insira seu email'
          : language === 'es'
            ? 'Por favor, ingrese su correo'
            : 'Please enter your email'
      );
      return;
    }

    if (!isValidEmail(email)) {
      setEmailError(
        language === 'pt'
          ? 'Email inválido'
          : language === 'es'
            ? 'Correo inválido'
            : 'Invalid email'
      );
      return;
    }

    setSelectedPlan(planId);
    await handleCheckout(planId, email);
  };

  const titles = {
    pt: { title: 'Planos Simples e Transparentes', subtitle: 'Escolha o plano perfeito para seu negócio' },
    en: { title: 'Simple and Transparent Plans', subtitle: 'Choose the perfect plan for your business' },
    es: { title: 'Planes Simples y Transparentes', subtitle: 'Elige el plan perfecto para tu negocio' },
  };

  const currentTitle = titles[language as keyof typeof titles] || titles.pt;

  // Mensagens user-friendly
  const getUserFriendlyError = (error: string | null): string => {
    if (!error) return '';

    // Se for erro técnico, mostrar mensagem genérica
    if (error.includes('stripe') || error.includes('API') || error.includes('network')) {
      return language === 'pt'
        ? 'Desculpe, houve um problema ao processar seu pagamento. Tente novamente.'
        : language === 'es'
          ? 'Lo sentimos, hubo un problema al procesar su pago. Intente de nuevo.'
          : 'Sorry, there was a problem processing your payment. Please try again.';
    }

    return error;
  };

  return (
    <div className="min-h-screen bg-background pt-16 sm:pt-20 pb-16 sm:pb-20">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            {currentTitle.title}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-2">
            {currentTitle.subtitle}
          </p>
        </motion.div>

        {/* Email Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-md mx-auto mb-10 sm:mb-12 px-2"
        >
          <div className="relative">
            <div className="absolute left-3 top-3 sm:top-3.5 text-muted-foreground">
              <Mail className="w-5 h-5" />
            </div>
            <input
              type="email"
              placeholder={language === 'pt' ? 'seu@email.com' : language === 'es' ? 'tu@correo.com' : 'your@email.com'}
              value={email}
              onChange={handleEmailChange}
              className={`w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-lg bg-foreground/10 border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background transition-all ${
                emailError
                  ? 'border-red-500 focus:ring-red-500'
                  : isEmailValid
                    ? 'border-green-500 focus:ring-green-500'
                    : 'border-border focus:ring-cyan-500'
              }`}
            />
          </div>

          {/* Email Error */}
          {emailError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-red-500 text-sm mt-2"
            >
              <AlertCircle className="w-4 h-4" />
              <span>{emailError}</span>
            </motion.div>
          )}

          {/* Email Valid Indicator */}
          {email && isEmailValid && !emailError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-green-500 text-sm mt-2"
            >
              <Check className="w-4 h-4" />
              <span>
                {language === 'pt' ? 'Email válido' : language === 'es' ? 'Correo válido' : 'Valid email'}
              </span>
            </motion.div>
          )}

          {/* API Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-red-500 text-sm mt-3 p-3 bg-red-500/10 rounded-lg"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{getUserFriendlyError(error)}</span>
            </motion.div>
          )}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-2">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col h-full"
            >
              <Card
                className={`relative h-full flex flex-col p-6 sm:p-8 transition-all hover:shadow-lg ${
                  plan.highlighted
                    ? 'border-2 border-cyan-500 bg-gradient-to-br from-cyan-500/10 to-transparent scale-100 sm:scale-105'
                    : 'border border-border hover:border-cyan-500/50'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-cyan-500 text-black px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap">
                      {language === 'pt' ? 'Mais Popular' : language === 'es' ? 'Más Popular' : 'Most Popular'}
                    </span>
                  </div>
                )}

                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-3xl sm:text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground ml-2 text-sm sm:text-base">{plan.period}</span>}
                </div>

                <Button
                  onClick={() => handlePlanClick(plan.id as 'startup' | 'professional' | 'enterprise')}
                  disabled={isLoading || !isEmailValid || selectedPlan !== null}
                  className={`w-full mb-8 text-sm sm:text-base py-2.5 sm:py-3 transition-all ${
                    plan.highlighted
                      ? 'bg-cyan-500 hover:bg-cyan-600 text-black disabled:bg-cyan-500/50'
                      : 'bg-foreground/10 hover:bg-foreground/20 text-foreground disabled:bg-foreground/5'
                  }`}
                >
                  {isLoading && selectedPlan === plan.id ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                      {language === 'pt' ? 'Processando...' : language === 'es' ? 'Procesando...' : 'Processing...'}
                    </>
                  ) : !isEmailValid ? (
                    language === 'pt' ? 'Insira seu email' : language === 'es' ? 'Ingrese su correo' : 'Enter your email'
                  ) : (
                    plan.cta
                  )}
                </Button>

                <div className="space-y-3 sm:space-y-4 flex-1">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 sm:mt-20 max-w-3xl mx-auto px-2"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
            {language === 'pt' ? 'Perguntas Frequentes' : language === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>

          <div className="space-y-4">
            {[
              {
                pt: { q: 'Posso cancelar minha assinatura a qualquer momento?', a: 'Sim, você pode cancelar sua assinatura a qualquer momento sem penalidades.' },
                en: { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel your subscription anytime without penalties.' },
                es: { q: '¿Puedo cancelar mi suscripción en cualquier momento?', a: 'Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones.' },
              },
              {
                pt: { q: 'Qual é o período de faturamento?', a: 'Oferecemos faturamento mensal. Planos anuais com desconto também estão disponíveis.' },
                en: { q: 'What is the billing period?', a: 'We offer monthly billing. Annual plans with discounts are also available.' },
                es: { q: '¿Cuál es el período de facturación?', a: 'Ofrecemos facturación mensual. También están disponibles planes anuales con descuento.' },
              },
              {
                pt: { q: 'Vocês oferecem teste gratuito?', a: 'Sim, oferecemos 14 dias de teste gratuito sem necessidade de cartão de crédito.' },
                en: { q: 'Do you offer a free trial?', a: 'Yes, we offer a 14-day free trial without requiring a credit card.' },
                es: { q: '¿Ofrecen una prueba gratuita?', a: 'Sí, ofrecemos una prueba gratuita de 14 días sin necesidad de tarjeta de crédito.' },
              },
            ].map((item, idx) => {
              const content = item[language as keyof typeof item] || item.pt;
              return (
                <Card key={idx} className="p-4 sm:p-6">
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">{content.q}</h3>
                  <p className="text-muted-foreground text-sm sm:text-base">{content.a}</p>
                </Card>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
