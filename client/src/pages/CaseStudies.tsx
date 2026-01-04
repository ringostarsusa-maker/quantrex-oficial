// Quantrex Case Studies Page
// Design: Futuristic Dark Premium

import { useLanguage } from '@/contexts/LanguageContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap } from 'lucide-react';

export default function CaseStudies() {
  const { t } = useLanguage();

  const cases = [
    {
      company: 'TechCorp Brasil',
      industry: 'SaaS',
      challenge: 'Dados espalhados em 12 plataformas diferentes, impossível tomar decisões rápidas',
      solution: 'Implementamos Quantrex para centralizar todos os dados em um dashboard único',
      results: [
        { metric: '3.2x', label: 'ROI' },
        { metric: '45%', label: 'Redução de Tempo' },
        { metric: '89%', label: 'Satisfação' },
      ],
    },
    {
      company: 'Retail Solutions',
      industry: 'E-commerce',
      challenge: 'Não conseguia identificar gargalos no funil de vendas',
      solution: 'Scorecard de Precisão com indicadores antecedentes e IA preditiva',
      results: [
        { metric: '2.8x', label: 'ROI' },
        { metric: '62%', label: 'Aumento de Conversão' },
        { metric: '94%', label: 'Precisão de Previsão' },
      ],
    },
    {
      company: 'Financial Advisors',
      industry: 'Consultoria',
      challenge: 'Relatórios manuais levavam 20 horas por semana',
      solution: 'Automação completa de relatórios e dashboards executivos',
      results: [
        { metric: '20h', label: 'Economizadas/Semana' },
        { metric: '100%', label: 'Precisão' },
        { metric: '5', label: 'Novos Clientes' },
      ],
    },
    {
      company: 'Growth Marketing Co',
      industry: 'Marketing Digital',
      challenge: 'Impossível rastrear ROI de múltiplas campanhas',
      solution: 'Integração com Google Ads, Meta, HubSpot e análise centralizada',
      results: [
        { metric: '4.1x', label: 'ROI' },
        { metric: '73%', label: 'Redução de CAC' },
        { metric: '156%', label: 'Crescimento' },
      ],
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
                {t.nav?.caseStudies || 'Casos de Sucesso'}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Veja como empresas como a sua transformaram seus dados em crescimento
              </p>
              <a href="/dashboard/demo">
                <Button size="lg" className="bg-[oklch(0.865_0.127_192.524)] hover:bg-[oklch(0.865_0.127_192.524/0.9)]">
                  {t.nav?.sandbox || 'Testar Gratuitamente'}
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-20 px-4">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {cases.map((caseStudy, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8 rounded-xl border border-[oklch(0.865_0.127_192.524/0.2)] hover:border-[oklch(0.865_0.127_192.524/0.5)] transition-colors duration-300"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{caseStudy.company}</h3>
                    <p className="text-sm text-[oklch(0.865_0.127_192.524)]">{caseStudy.industry}</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">Desafio</p>
                      <p className="text-foreground">{caseStudy.challenge}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground mb-1">Solução</p>
                      <p className="text-foreground">{caseStudy.solution}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[oklch(0.865_0.127_192.524/0.2)]">
                    {caseStudy.results.map((result, i) => (
                      <div key={i} className="text-center">
                        <p className="text-2xl font-bold text-[oklch(0.865_0.127_192.524)] mb-1">
                          {result.metric}
                        </p>
                        <p className="text-xs text-muted-foreground">{result.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
