import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LiveIndicatorProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showPulse?: boolean;
}

export function LiveIndicator({ 
  className, 
  size = 'md', 
  label = 'AO VIVO',
  showPulse = true 
}: LiveIndicatorProps) {
  const sizeClasses = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4',
  };

  const textClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative">
        <motion.div
          className={cn(
            'rounded-full bg-green-500',
            sizeClasses[size]
          )}
          animate={showPulse ? {
            scale: [1, 1.2, 1],
            opacity: [1, 0.8, 1],
          } : {}}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        {showPulse && (
          <motion.div
            className={cn(
              'absolute inset-0 rounded-full bg-green-500/50',
              sizeClasses[size]
            )}
            animate={{
              scale: [1, 2, 2],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        )}
      </div>
      {label && (
        <span className={cn('font-semibold text-green-500', textClasses[size])}>
          {label}
        </span>
      )}
    </div>
  );
}

interface LastUpdatedProps {
  date: Date;
  className?: string;
}

export function LastUpdated({ date, className }: LastUpdatedProps) {
  const formatTime = (d: Date) => {
    return d.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <motion.span
      key={date.getTime()}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 1 }}
      className={cn('text-xs text-muted-foreground', className)}
    >
      Atualizado às {formatTime(date)}
    </motion.span>
  );
}
