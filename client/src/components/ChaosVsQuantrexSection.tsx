// Quantrex LLC - Chaos vs Quantrex Section Component
// Design: Futuristic Dark Premium - Narrativa comparativa impactante

import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, BarChart3, Brain, CheckCircle2 } from 'lucide-react';

export function ChaosVsQuantrexSection() {
  const scenarios = [
    {
      title: 'Coleta de Dados',
      chaos: 'Dados espalhados em 10+ plataformas diferentes. Ninguém sabe a verdade real.',
      quantrex: 'Todos os dados centralizados e sincronizados em tempo real. Uma única fonte de verdade.',
      icon: BarChart3,
    },
    {
      title: 'Análise',
      chaos: 'Horas gastas em planilhas Excel. Erros humanos. Insights chegam tarde demais.',
      quantrex: 'Automação inteligente analisa milhões de pontos de dados em segundos. Insights acionáveis agora.',
      icon: Brain,
    },
    {
      title: 'Decisões',
      chaos: 'Baseadas em "achismo" e intuição. Sem dados para sustentar. Risco alto.',
      quantrex: 'Baseadas em dados reais. Previsões com 94% de precisão usando automação inteligente. Risco minimizado.',
      icon: TrendingUp,
    },
    {
      title: 'Resultados',
      chaos: 'Crescimento lento e imprevisível. Não sabe onde o dinheiro está sendo gasto.',
      quantrex: '3.2x ROI médio. Crescimento acelerado e previsível com sistema inteligente. Controle total.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[oklch(0.795_0.145_85.873/0.08)] rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            <span className="text-[oklch(0.65_0.22_25)]">Caos</span> vs{' '}
            <span className="gradient-text-cyan-gold">Quantrex</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Veja como a Quantrex transforma o caos de dados em clareza estratégica com automação inteligente
          </motion.p>
        </div>

        {/* Comparison Grid */}
        <div className="space-y-6">
          {scenarios.map((scenario, index) => {
            const Icon = scenario.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="grid md:grid-cols-3 gap-6 items-start"
              >
                {/* Icon Column */}
                <div className="md:col-span-1 flex justify-center md:justify-start">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[oklch(0.865_0.127_192.524/0.2)] to-[oklch(0.795_0.145_85.873/0.1)] border border-[oklch(0.865_0.127_192.524/0.3)] flex items-center justify-center"
                  >
                    <Icon className="w-8 h-8 text-[oklch(0.865_0.127_192.524)]" />
                  </motion.div>
                </div>

                {/* Content Columns */}
                <div className="md:col-span-2 grid md:grid-cols-2 gap-6">
                  {/* Chaos Column */}
                  <div className="glass-card rounded-xl p-6 border border-[oklch(0.65_0.22_25/0.3)] hover:border-[oklch(0.65_0.22_25/0.5)] transition-all duration-300">
                    <div className="flex items-start gap-3 mb-3">
                      <AlertCircle className="w-5 h-5 text-[oklch(0.65_0.22_25)] flex-shrink-0 mt-0.5" />
                      <h3 className="text-lg font-semibold text-foreground">
                        {scenario.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {scenario.chaos}
                    </p>
                  </div>

                  {/* Quantrex Column */}
                  <div className="glass-card rounded-xl p-6 border border-[oklch(0.865_0.127_192.524/0.3)] hover:border-[oklch(0.865_0.127_192.524/0.5)] transition-all duration-300 hover:neon-border-cyan">
                    <div className="flex items-start gap-3 mb-3">
                      <TrendingUp className="w-5 h-5 text-[oklch(0.865_0.127_192.524)] flex-shrink-0 mt-0.5" />
                      <h3 className="text-lg font-semibold text-foreground">
                        Com Quantrex
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {scenario.quantrex}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block glass-card rounded-2xl p-8 border border-[oklch(0.865_0.127_192.524/0.3)]">
            <p className="text-lg text-muted-foreground mb-4">
              Pronto para sair do caos?
            </p>
            <a
              href="mailto:quantrexllc@gmail.com?subject=Começar com Quantrex"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full btn-premium font-semibold transition-all duration-300"
            >
              Agende sua demonstração
              <TrendingUp className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
