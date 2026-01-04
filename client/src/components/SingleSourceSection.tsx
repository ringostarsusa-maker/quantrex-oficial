// Quantrex LLC - Single Source Section Component
// Design: Futuristic Dark Premium - Seção de integrações com glassmorphism

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Plug, CheckCircle2 } from 'lucide-react';

// Integration logos - using placeholder icons with brand colors
const integrations = [
  { name: 'Salesforce', color: '#00A1E0', icon: 'SF' },
  { name: 'Facebook', color: '#1877F2', icon: 'f' },
  { name: 'HubSpot', color: '#FF7A59', icon: 'H' },
  { name: 'Google Analytics', color: '#E37400', icon: 'GA' },
  { name: 'Google Ads', color: '#4285F4', icon: 'G' },
  { name: 'Google Business', color: '#34A853', icon: 'GB' },
  { name: 'Shopify', color: '#96BF48', icon: 'S' },
  { name: 'Stripe', color: '#635BFF', icon: 'S' },
  { name: 'QuickBooks', color: '#2CA01C', icon: 'QB' },
  { name: 'LinkedIn', color: '#0A66C2', icon: 'in' },
  { name: 'Microsoft', color: '#00A4EF', icon: 'M' },
  { name: 'Slack', color: '#4A154B', icon: 'S' },
];

export function SingleSourceSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass-card border border-[oklch(0.865_0.127_192.524/0.3)]"
          >
            <Plug className="w-4 h-4 text-[oklch(0.865_0.127_192.524)]" />
            <span className="text-sm font-medium text-muted-foreground">Integrações Nativas</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            {t.singleSource.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            {t.singleSource.subtitle}{' '}
            <span className="px-2 py-1 rounded-lg bg-[oklch(0.795_0.145_85.873/0.15)] border border-[oklch(0.795_0.145_85.873/0.3)] font-medium text-[oklch(0.879_0.121_95.277)]">
              {t.singleSource.subtitleHighlight}
            </span>
          </motion.p>
        </div>

        {/* Integrations Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="glass-card p-8 md:p-12 border border-[oklch(1_0_0/0.1)]">
            {/* Integration Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={integration.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group"
                >
                  <div className="glass-card rounded-xl p-4 border border-[oklch(1_0_0/0.08)] hover:border-[oklch(0.865_0.127_192.524/0.3)] transition-all duration-500 hover:neon-border-cyan">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg"
                        style={{ 
                          backgroundColor: integration.color,
                          boxShadow: `0 4px 20px ${integration.color}40`
                        }}
                      >
                        {integration.icon}
                      </div>
                      <div>
                        <p className="text-foreground font-medium text-sm">{integration.name}</p>
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.865_0.127_192.524)] animate-pulse" />
                          <p className="text-[oklch(0.865_0.127_192.524)] text-xs">Connected</p>
                        </div>
                      </div>
                    </div>
                    {/* Mini Chart */}
                    <div className="mt-3 flex items-end gap-0.5 h-8">
                      {[40, 60, 45, 80, 55, 70, 65].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${height}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.05 + i * 0.05 }}
                          className="flex-1 bg-[oklch(0.865_0.127_192.524/0.3)] rounded-sm group-hover:bg-[oklch(0.865_0.127_192.524/0.6)] transition-colors duration-300"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative Lines */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
              <svg className="absolute w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.865 0.127 192.524)" />
                    <stop offset="100%" stopColor="oklch(0.795 0.145 85.873)" />
                  </linearGradient>
                </defs>
                <path d="M0,50 Q25,30 50,50 T100,50" stroke="url(#lineGradCyan)" strokeWidth="0.5" fill="none" />
                <path d="M0,30 Q25,50 50,30 T100,30" stroke="url(#lineGradCyan)" strokeWidth="0.3" fill="none" />
                <path d="M0,70 Q25,50 50,70 T100,70" stroke="url(#lineGradCyan)" strokeWidth="0.3" fill="none" />
              </svg>
            </div>

            {/* Center Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[oklch(0.865_0.127_192.524/0.2)] to-[oklch(0.795_0.145_85.873/0.1)] blur-2xl" />
            </div>
          </div>

          {/* Corner Glows */}
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-[oklch(0.865_0.127_192.524/0.15)] rounded-full blur-3xl" />
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-[oklch(0.795_0.145_85.873/0.1)] rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
