// Quantrex LLC - Scorecard Section Component
// Design: Futuristic Dark Premium - Features com ícones neon

import { useLanguage } from '@/contexts/LanguageContext';
import { Brain, TrendingUp, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  ai: Brain,
  indicators: TrendingUp,
  insights: FileText,
};

const colorMap = {
  ai: { 
    bg: 'bg-[oklch(0.865_0.127_192.524/0.15)]',
    border: 'border-[oklch(0.865_0.127_192.524/0.3)]',
    icon: 'text-[oklch(0.865_0.127_192.524)]',
    glow: 'neon-border-cyan',
    shadow: 'shadow-[0_0_30px_oklch(0.865_0.127_192.524/0.2)]'
  },
  indicators: { 
    bg: 'bg-[oklch(0.795_0.145_85.873/0.15)]',
    border: 'border-[oklch(0.795_0.145_85.873/0.3)]',
    icon: 'text-[oklch(0.795_0.145_85.873)]',
    glow: 'neon-border-gold',
    shadow: 'shadow-[0_0_30px_oklch(0.795_0.145_85.873/0.2)]'
  },
  insights: { 
    bg: 'bg-[oklch(0.65_0.22_25/0.15)]',
    border: 'border-[oklch(0.65_0.22_25/0.3)]',
    icon: 'text-[oklch(0.65_0.22_25)]',
    glow: '',
    shadow: 'shadow-[0_0_30px_oklch(0.65_0.22_25/0.2)]'
  },
};

export function ScorecardSection() {
  const { t } = useLanguage();

  return (
    <section id="solutions" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[oklch(0.795_0.145_85.873/0.08)] rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            {t.scorecard.title}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4"
          >
            <p className="text-lg text-muted-foreground">
              <span className="px-2 py-1 rounded-lg bg-[oklch(0.65_0.22_25/0.15)] text-[oklch(0.65_0.22_25)] font-medium border border-[oklch(0.65_0.22_25/0.3)]">
                {t.scorecard.highlight}
              </span>{' '}
              {t.scorecard.description}
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {t.scorecard.features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            const colors = colorMap[feature.icon as keyof typeof colorMap];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className={`glass-card rounded-2xl p-8 h-full border ${colors.border} hover:${colors.glow} transition-all duration-500 hover:${colors.shadow}`}>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${colors.icon}`} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-[oklch(0.865_0.127_192.524)] transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Bottom Accent Line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className={`mt-6 h-0.5 bg-gradient-to-r from-[${colors.icon}] to-transparent`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
