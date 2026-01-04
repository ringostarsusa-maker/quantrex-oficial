// Quantrex LLC - Process Section Component
// Design: Futuristic Dark Premium - Steps à esquerda, dashboard à direita

import { useLanguage } from '@/contexts/LanguageContext';
import { Link2, BarChart2, Target, Calendar, TrendingUp, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  link: Link2,
  chart: BarChart2,
  target: Target,
  calendar: Calendar,
};

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section id="features" className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[oklch(0.795_0.145_85.873/0.06)] rounded-full blur-[100px] translate-x-1/3" />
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
            {t.process.title}
            <br />
            <span className="gradient-text-cyan-gold">{t.process.titleHighlight}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            {t.process.subtitle}{' '}
            <span className="px-2 py-1 rounded-lg bg-[oklch(0.795_0.145_85.873/0.15)] border border-[oklch(0.795_0.145_85.873/0.3)] font-medium text-[oklch(0.879_0.121_95.277)]">
              {t.process.subtitleHighlight}
            </span>
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Steps */}
          <div className="space-y-4">
            {t.process.steps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex gap-4 p-4 rounded-xl glass-card glass-card-hover">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[oklch(0.865_0.127_192.524/0.2)] to-[oklch(0.795_0.145_85.873/0.1)] border border-[oklch(0.865_0.127_192.524/0.3)] flex items-center justify-center group-hover:neon-border-cyan transition-all duration-500">
                        <Icon className="w-5 h-5 text-[oklch(0.865_0.127_192.524)] group-hover:text-[oklch(0.879_0.121_95.277)] transition-colors duration-300" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-[oklch(0.865_0.127_192.524)] transition-colors">
                          {step.title}
                        </h3>
                        {step.badge && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-[oklch(0.865_0.127_192.524/0.15)] text-[oklch(0.865_0.127_192.524)] rounded-full border border-[oklch(0.865_0.127_192.524/0.3)]">
                            {step.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glass-card p-6 border border-[oklch(1_0_0/0.1)]">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{t.dashboard.weeklyScore}</h4>
                  <p className="text-xs text-muted-foreground">Updated 2 min ago</p>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[oklch(0.865_0.127_192.524/0.1)] border border-[oklch(0.865_0.127_192.524/0.3)]">
                  <CheckCircle2 className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                  <span className="text-xs text-[oklch(0.865_0.127_192.524)]">Live</span>
                </div>
              </div>

              {/* Score Cards Row */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="oklch(0.18 0.006 286.033)"
                        strokeWidth="6"
                        fill="none"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="url(#scoreGradient)"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${87 * 2.2} 220`}
                        strokeLinecap="round"
                        className="drop-shadow-[0_0_8px_oklch(0.865_0.127_192.524/0.5)]"
                      />
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="oklch(0.865 0.127 192.524)" />
                          <stop offset="100%" stopColor="oklch(0.795 0.145 85.873)" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold gradient-text-cyan-gold">87</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{t.dashboard.performance}</p>
                </div>
                <div className="glass-card p-3 border border-[oklch(0.865_0.127_192.524/0.2)]">
                  <p className="text-[10px] font-medium text-[oklch(0.865_0.127_192.524)] uppercase">{t.dashboard.weeklyTrend}</p>
                  <p className="text-xl font-bold text-foreground">+8%</p>
                  <TrendingUp className="w-4 h-4 text-[oklch(0.865_0.127_192.524)] mt-1" />
                </div>
                <div className="glass-card p-3 border border-[oklch(0.795_0.145_85.873/0.2)]">
                  <p className="text-[10px] font-medium text-[oklch(0.795_0.145_85.873)] uppercase">{t.dashboard.aboveTarget}</p>
                  <p className="text-xl font-bold text-foreground">7</p>
                  <p className="text-xs text-muted-foreground">metrics</p>
                </div>
              </div>

              {/* Analysis Complete */}
              <div className="glass-card p-4 mb-6 border border-[oklch(0.865_0.127_192.524/0.2)]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-[oklch(0.865_0.127_192.524)] animate-pulse-glow" />
                  <span className="text-xs font-medium text-[oklch(0.865_0.127_192.524)]">{t.dashboard.analysisComplete}</span>
                </div>
                <p className="text-sm text-muted-foreground">{t.dashboard.excellentPerformance}</p>
              </div>

              {/* Metrics Grid */}
              <div className="space-y-4">
                {/* Marketing */}
                <div>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase mb-2">{t.dashboard.marketing}</p>
                  <div className="grid grid-cols-4 gap-2">
                    <MetricCard label={t.dashboard.websiteVisitors} value="12.4K" percent={92} color="cyan" />
                    <MetricCard label={t.dashboard.leadConversion} value="24.7%" percent={54} color="gold" />
                    <MetricCard label={t.dashboard.campaignROI} value="3.2x" percent={88} color="cyan" />
                    <MetricCard label={t.dashboard.pipelineVelocity} value="$1.2M" percent={76} color="gold" />
                  </div>
                </div>

                {/* Products & Operations */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase mb-2">{t.dashboard.products}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <MetricCard label={t.dashboard.featureAdoption} value="54%" percent={54} color="gold" small />
                      <MetricCard label={t.dashboard.sprintVelocity} value="38" percent={76} color="cyan" small />
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase mb-2">{t.dashboard.operations}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <MetricCard label={t.dashboard.systemUptime} value="99.9%" percent={99} color="cyan" small />
                      <MetricCard label={t.dashboard.burnRate} value="$85K" percent={65} color="red" small />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-[oklch(0.865_0.127_192.524/0.15)] rounded-full blur-3xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[oklch(0.795_0.145_85.873/0.1)] rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  percent: number;
  color: 'cyan' | 'gold' | 'red';
  small?: boolean;
}

function MetricCard({ label, value, percent, color, small }: MetricCardProps) {
  const colorClasses = {
    cyan: 'text-[oklch(0.865_0.127_192.524)]',
    gold: 'text-[oklch(0.879_0.121_95.277)]',
    red: 'text-[oklch(0.65_0.22_25)]',
  };

  const bgClasses = {
    cyan: 'bg-[oklch(0.865_0.127_192.524)]',
    gold: 'bg-[oklch(0.795_0.145_85.873)]',
    red: 'bg-[oklch(0.65_0.22_25)]',
  };

  const borderClasses = {
    cyan: 'border-[oklch(0.865_0.127_192.524/0.2)]',
    gold: 'border-[oklch(0.795_0.145_85.873/0.2)]',
    red: 'border-[oklch(0.65_0.22_25/0.2)]',
  };

  return (
    <div className={`glass-card rounded-lg ${small ? 'p-2' : 'p-3'} border ${borderClasses[color]} hover:neon-border-cyan transition-all duration-300`}>
      <p className={`${colorClasses[color]} font-bold ${small ? 'text-lg' : 'text-xl'}`}>{value}</p>
      <p className={`text-muted-foreground ${small ? 'text-[9px]' : 'text-[10px]'} mt-0.5 leading-tight`}>{label}</p>
      <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className={`h-full ${bgClasses[color]} rounded-full`}
        />
      </div>
      <p className="text-[9px] text-muted-foreground mt-1">{percent}% of goal</p>
    </div>
  );
}
