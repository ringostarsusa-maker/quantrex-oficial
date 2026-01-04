// Quantrex Solutions Page
// Design: Futuristic Dark Premium

import { useLanguage } from '@/contexts/LanguageContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Users, Building2, CheckCircle2, Target } from 'lucide-react';

export default function Solutions() {
  const { t } = useLanguage();

  const solutions = [
    {
      icon: Building2,
      title: 'Enterprise',
      description: 'Para grandes corporações que precisam de escalabilidade, segurança e suporte dedicado.',
      features: ['Integração ilimitada', 'Suporte 24/7', 'SLA garantido', 'Customização completa'],
    },
    {
      icon: Users,
      title: 'Mid-Market',
      description: 'Para empresas em crescimento que precisam de visibilidade total dos seus dados.',
      features: ['Até 10 integrações', 'Suporte prioritário', 'Dashboards ilimitados', 'Relatórios automáticos'],
    },
    {
      icon: Target,
      title: 'Startups',
      description: 'Para startups que querem crescer rápido com dados inteligentes.',
      features: ['Até 5 integrações', 'Suporte por email', '3 usuários', 'Análise básica'],
    },
    {
      icon: CheckCircle2,
      title: 'Agências',
      description: 'Para agências que gerenciam múltiplos clientes e precisam de isolamento de dados.',
      features: ['Clientes ilimitados', 'White-label disponível', 'API completa', 'Suporte técnico'],
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[oklch(0.865_0.127_192.524/0.15)] rounded-full blur-[120px] transform translate-x-1/3 -translate-y-1/4" />
          </div>

          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                {t.nav?.solutions || 'Soluções'} Para Cada Negócio
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Escolha a solução que melhor se adequa ao seu tamanho e necessidades
              </p>
              <a href="/dashboard/demo">
                <Button size="lg" className="bg-[oklch(0.865_0.127_192.524)] hover:bg-[oklch(0.865_0.127_192.524/0.9)]">
                  {t.nav?.sandbox || 'Agendar Sessão Gratuita'}
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-8 rounded-xl border border-[oklch(0.865_0.127_192.524/0.2)] hover:border-[oklch(0.865_0.127_192.524/0.5)] transition-colors duration-300"
                  >
                    <Icon className="w-14 h-14 text-[oklch(0.865_0.127_192.524)] mb-4" />
                    <h3 className="text-2xl font-bold text-foreground mb-2">{solution.title}</h3>
                    <p className="text-muted-foreground mb-6">{solution.description}</p>
                    <ul className="space-y-2 mb-6">
                      {solution.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-2 h-2 bg-[oklch(0.865_0.127_192.524)] rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a href="/qualify">
                      <Button variant="outline" className="w-full">
                        Saiba Mais
                      </Button>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
