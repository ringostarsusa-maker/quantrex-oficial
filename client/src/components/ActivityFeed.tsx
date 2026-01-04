import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Phone, Mail, Calendar, DollarSign, CheckSquare, Bell } from 'lucide-react';
import { LiveIndicator } from './LiveIndicator';
import type { RealTimeActivity } from '@/hooks/useRealTimeData';

interface ActivityFeedProps {
  activities: RealTimeActivity[];
  className?: string;
  maxItems?: number;
}

const activityIcons = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  deal: DollarSign,
  task: CheckSquare,
  alert: Bell,
};

const activityColors = {
  call: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  email: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  meeting: 'bg-green-500/20 text-green-400 border-green-500/30',
  deal: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  task: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  alert: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const statusColors = {
  live: 'bg-green-500',
  completed: 'bg-blue-500',
  pending: 'bg-amber-500',
};

export function ActivityFeed({ activities, className, maxItems = 5 }: ActivityFeedProps) {
  const displayActivities = activities.slice(0, maxItems);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);

    if (seconds < 60) return 'agora';
    if (minutes < 60) return `${minutes}m atrás`;
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Card className={cn('border-border/50 bg-card/50 backdrop-blur-sm', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Atividade em Tempo Real</CardTitle>
          <LiveIndicator size="sm" label="" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <AnimatePresence mode="popLayout">
          {displayActivities.map((activity, index) => {
            const Icon = activityIcons[activity.type];
            return (
              <motion.div
                key={activity.id}
                layout
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.95 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  layout: { duration: 0.3 },
                }}
                className={cn(
                  'flex items-start gap-3 p-3 rounded-lg border transition-colors',
                  activityColors[activity.type]
                )}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-foreground truncate">
                      {activity.title}
                    </span>
                    <div className={cn(
                      'w-2 h-2 rounded-full flex-shrink-0',
                      statusColors[activity.status]
                    )} />
                  </div>
                  <p className="text-xs text-muted-foreground truncate">
                    {activity.description}
                  </p>
                  {activity.value && (
                    <p className="text-xs font-semibold text-amber-400 mt-1">
                      R$ {activity.value.toLocaleString('pt-BR')}
                    </p>
                  )}
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">
                  {formatTime(activity.timestamp)}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {displayActivities.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Aguardando atividades...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
