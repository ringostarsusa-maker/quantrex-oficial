import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Target, 
  Zap,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { LiveIndicator } from './LiveIndicator';

interface Stat {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  format: 'number' | 'currency' | 'percentage';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

interface AnimatedStatsWidgetProps {
  className?: string;
}

const initialStats: Stat[] = [
  { id: 'leads', label: 'Leads Ativos', value: 127, previousValue: 118, format: 'number', icon: Users, color: 'cyan' },
  { id: 'revenue', label: 'Receita Mensal', value: 89500, previousValue: 82000, format: 'currency', icon: DollarSign, color: 'green' },
  { id: 'conversion', label: 'Taxa Conversao', value: 23.5, previousValue: 21.2, format: 'percentage', icon: Target, color: 'amber' },
  { id: 'velocity', label: 'Vel. Pipeline', value: 4.2, previousValue: 3.8, format: 'number', icon: Zap, color: 'purple' },
];

export function AnimatedStatsWidget({ className }: AnimatedStatsWidgetProps) {
  const [stats, setStats] = useState(initialStats);
  const [highlightedStat, setHighlightedStat] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => {
        const randomIndex = Math.floor(Math.random() * prevStats.length);
        const updatedStats = [...prevStats];
        const stat = { ...updatedStats[randomIndex] };
        
        const change = (Math.random() - 0.4) * 0.05;
        stat.previousValue = stat.value;
        stat.value = Math.max(0, stat.value * (1 + change));
        
        if (stat.format === 'percentage') {
          stat.value = Math.min(100, stat.value);
        }
        
        updatedStats[randomIndex] = stat;
        setHighlightedStat(stat.id);
        
        setTimeout(() => setHighlightedStat(null), 1500);
        
        return updatedStats;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const formatValue = (value: number, format: string) => {
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(value);
      case 'percentage':
        return `${value.toFixed(1)}%`;
      default:
        return value.toFixed(1);
    }
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
      green: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' },
      amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
      purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
    };
    return colors[color] || colors.cyan;
  };

  return (
    <Card className={cn('border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Metricas em Tempo Real</CardTitle>
          <LiveIndicator size="sm" label="" />
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = getColorClasses(stat.color);
          const trend = stat.value - stat.previousValue;
          const trendPercentage = stat.previousValue ? ((trend) / stat.previousValue) * 100 : 0;
          const isHighlighted = highlightedStat === stat.id;

          return (
            <motion.div
              key={stat.id}
              layout
              className={cn(
                'relative p-3 rounded-lg border transition-all duration-300',
                colorClasses.bg,
                colorClasses.border,
                isHighlighted && 'ring-2 ring-offset-2 ring-offset-background',
                isHighlighted && stat.color === 'cyan' && 'ring-cyan-400',
                isHighlighted && stat.color === 'green' && 'ring-green-400',
                isHighlighted && stat.color === 'amber' && 'ring-amber-400',
                isHighlighted && stat.color === 'purple' && 'ring-purple-400'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={cn('p-1.5 rounded-md', colorClasses.bg)}>
                  <Icon className={cn('w-3.5 h-3.5', colorClasses.text)} />
                </div>
                <span className="text-xs text-muted-foreground font-medium truncate">
                  {stat.label}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={stat.value.toFixed(2)}
                  initial={{ opacity: 0.5, y: isHighlighted ? -5 : 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end justify-between"
                >
                  <span className={cn(
                    'text-lg font-bold transition-colors',
                    isHighlighted ? colorClasses.text : 'text-foreground'
                  )}>
                    {formatValue(stat.value, stat.format)}
                  </span>
                  
                  <div className={cn(
                    'flex items-center gap-0.5 text-xs font-medium',
                    trend >= 0 ? 'text-green-400' : 'text-red-400'
                  )}>
                    {trend >= 0 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    <span>{Math.abs(trendPercentage).toFixed(1)}%</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {isHighlighted && (
                <motion.div
                  className={cn(
                    'absolute bottom-0 left-0 h-0.5',
                    stat.color === 'cyan' && 'bg-cyan-400',
                    stat.color === 'green' && 'bg-green-400',
                    stat.color === 'amber' && 'bg-amber-400',
                    stat.color === 'purple' && 'bg-purple-400'
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}
