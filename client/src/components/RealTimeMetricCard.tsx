import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useEffect, useState } from 'react';

interface RealTimeMetricCardProps {
  title: string;
  value: number;
  previousValue?: number;
  format?: 'number' | 'currency' | 'percentage';
  icon?: React.ReactNode;
  className?: string;
  accentColor?: string;
}

export function RealTimeMetricCard({
  title,
  value,
  previousValue,
  format = 'number',
  icon,
  className,
  accentColor = 'cyan',
}: RealTimeMetricCardProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const [prevValue, setPrevValue] = useState(value);

  useEffect(() => {
    if (value !== prevValue) {
      setIsAnimating(true);
      setPrevValue(value);
      
      const duration = 400;
      const startValue = displayValue;
      const diff = value - startValue;
      const startTime = performance.now();
      
      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        
        setDisplayValue(startValue + diff * eased);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(value);
          setIsAnimating(false);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [value]);

  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(val);
      case 'percentage':
        return `${val.toFixed(1)}%`;
      default:
        return Math.round(val).toLocaleString('pt-BR');
    }
  };

  const trend = previousValue !== undefined ? value - previousValue : 0;
  const trendPercentage = previousValue ? ((value - previousValue) / previousValue) * 100 : 0;

  const accentColors: Record<string, string> = {
    cyan: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/30',
    green: 'from-green-500/20 to-green-600/10 border-green-500/30',
    blue: 'from-blue-500/20 to-blue-600/10 border-blue-500/30',
    amber: 'from-amber-500/20 to-amber-600/10 border-amber-500/30',
    purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
  };

  return (
    <Card className={cn(
      'relative overflow-hidden border bg-gradient-to-br backdrop-blur-sm',
      accentColors[accentColor] || accentColors.cyan,
      className
    )}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </span>
          {icon && (
            <div className="text-muted-foreground/70">
              {icon}
            </div>
          )}
        </div>

        <div className="flex items-end gap-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={Math.round(displayValue)}
              initial={{ opacity: 0.8, y: isAnimating ? -5 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.8, y: 5 }}
              transition={{ duration: 0.15 }}
              className={cn(
                'text-2xl font-bold text-foreground',
                isAnimating && 'text-cyan-400'
              )}
            >
              {formatValue(displayValue)}
            </motion.div>
          </AnimatePresence>

          {previousValue !== undefined && (
            <div className={cn(
              'flex items-center gap-1 text-xs font-medium mb-1',
              trend > 0 && 'text-green-500',
              trend < 0 && 'text-red-500',
              trend === 0 && 'text-muted-foreground'
            )}>
              {trend > 0 && <TrendingUp className="w-3 h-3" />}
              {trend < 0 && <TrendingDown className="w-3 h-3" />}
              {trend === 0 && <Minus className="w-3 h-3" />}
              <span>
                {trend > 0 ? '+' : ''}{trendPercentage.toFixed(1)}%
              </span>
            </div>
          )}
        </div>

        {isAnimating && (
          <motion.div
            className="absolute bottom-0 left-0 h-0.5 bg-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.5 }}
          />
        )}
      </CardContent>
    </Card>
  );
}
