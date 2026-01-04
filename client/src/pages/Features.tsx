// Quantrex Features Page
// Design: Futuristic Dark Premium

import { useLanguage } from '@/contexts/LanguageContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { BarChart3, Brain, Shield, TrendingUp, Gauge, CheckCircle2 } from 'lucide-react';

export default function Features() {
  const { t } = useLanguage();

  const features = [
    {
      icon: BarChart3,
      title: t.scorecard?.features?.[0]?.title || 'AI-Powered Analysis',
      description: t.scorecard?.features?.[0]?.description || 'Our AI analyzes all your data internally.',
    },
    {
      icon: TrendingUp,
      title: t.scorecard?.features?.[1]?.title || 'Leading Indicators',
      description: t.scorecard?.features?.[1]?.description || 'Measuring revenue is like driving in the rear view mirror.',
    },
    {
      icon: Gauge,
      title: t.scorecard?.features?.[2]?.title || 'Clear And Actionable Insights',
      description: t.scorecard?.features?.[2]?.description || 'Stop fighting with the spreadsheet from hell.',
    },
    {
      icon: Brain,
      title: 'Machine Learning',
      description: 'Our platform learns from your data patterns and improves recommendations over time.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, GDPR compliant, and regular security audits.',
    },
    {
      icon: CheckCircle2,
      title: 'Real-Time Updates',
      description: 'Get instant notifications when metrics change or anomalies are detected.',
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
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[oklch(0.795_0.145_85.873/0.1)] rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/4" />
          </div>

          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                {t.nav?.features || 'Recursos'} Poderosos
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Descubra as capacidades que transformam dados em decisões estratégicas
              </p>
              <a href="/dashboard/demo">
                <Button size="lg" className="bg-[oklch(0.865_0.127_192.524)] hover:bg-[oklch(0.865_0.127_192.524/0.9)]">
                  {t.nav?.sandbox || 'Agendar Sessão Gratuita'}
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-6 rounded-xl border border-[oklch(0.865_0.127_192.524/0.2)] hover:border-[oklch(0.865_0.127_192.524/0.5)] transition-colors duration-300"
                  >
                    <Icon className="w-12 h-12 text-[oklch(0.865_0.127_192.524)] mb-4" />
                    <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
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
