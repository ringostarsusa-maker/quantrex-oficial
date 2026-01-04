// Quantrex LLC - Technology Section Component
// Design: Futuristic Dark Premium - Features tecnológicas com neon

import { useLanguage } from '@/contexts/LanguageContext';
import { Brain, Activity, Shield, Cog } from 'lucide-react';
import { motion } from 'framer-motion';

const icons = [Brain, Activity, Shield, Cog];

const iconColors = [
  { bg: 'bg-[oklch(0.865_0.127_192.524/0.2)]', icon: 'text-[oklch(0.865_0.127_192.524)]', glow: 'shadow-[0_0_20px_oklch(0.865_0.127_192.524/0.5)]' },
  { bg: 'bg-[oklch(0.795_0.145_85.873/0.2)]', icon: 'text-[oklch(0.795_0.145_85.873)]', glow: 'shadow-[0_0_20px_oklch(0.795_0.145_85.873/0.5)]' },
  { bg: 'bg-[oklch(0.865_0.127_192.524/0.2)]', icon: 'text-[oklch(0.865_0.127_192.524)]', glow: 'shadow-[0_0_20px_oklch(0.865_0.127_192.524/0.5)]' },
  { bg: 'bg-[oklch(0.795_0.145_85.873/0.2)]', icon: 'text-[oklch(0.795_0.145_85.873)]', glow: 'shadow-[0_0_20px_oklch(0.795_0.145_85.873/0.5)]' },
];

export function TechnologySection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 w-[800px] h-[600px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-[oklch(0.795_0.145_85.873/0.08)] rounded-full blur-[120px]" />
        
        {/* Animated Particles */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 w-2 h-2 bg-[oklch(0.865_0.127_192.524)] rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-[oklch(0.795_0.145_85.873)] rounded-full blur-sm"
        />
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
            {t.technology.title}
          </motion.h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {t.technology.features.map((feature, index) => {
            const Icon = icons[index];
            const colors = iconColors[index];
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="glass-card rounded-2xl p-6 lg:p-8 h-full border border-[oklch(1_0_0/0.1)] hover:border-[oklch(0.865_0.127_192.524/0.3)] transition-all duration-500 hover:neon-border-cyan">
                  <div className="flex gap-5">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center ${colors.glow} transition-all duration-300 group-hover:scale-110`}>
                        <Icon className={`w-6 h-6 ${colors.icon}`} />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-[oklch(0.865_0.127_192.524)] transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '94%', label: 'Precisão Preditiva', color: 'cyan' },
            { value: '24/7', label: 'Monitoramento', color: 'gold' },
            { value: '12K+', label: 'Cenários Simulados', color: 'cyan' },
            { value: '0', label: 'Erros Operacionais', color: 'gold' },
          ].map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center glass-card p-6 rounded-xl border border-[oklch(1_0_0/0.1)] hover:border-[oklch(0.865_0.127_192.524/0.3)] transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <motion.p 
                className={`text-3xl md:text-4xl font-bold ${stat.color === 'cyan' ? 'text-[oklch(0.865_0.127_192.524)]' : 'text-[oklch(0.795_0.145_85.873)]'}`}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
              >
                {stat.value}
              </motion.p>
              <p className="text-muted-foreground text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
