/**
 * Achievement Badges - Sistema de badges/achievements
 * Mostra progresso do usuário com badges visuais
 */

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import {
  MessageCircle,
  Target,
  TrendingUp,
  Zap,
  Trophy,
  Star,
  Flame,
  Crown,
} from 'lucide-react';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

interface AchievementBadgesProps {
  achievements: Achievement[];
  compact?: boolean;
}

const defaultAchievements: Achievement[] = [
  {
    id: 'first-chat',
    name: 'Primeira Conversa',
    description: 'Teve sua primeira conversa com Oliver',
    icon: <MessageCircle className="w-4 h-4" />,
    color: 'bg-cyan-500/20 text-cyan-500 border-cyan-500/50',
    unlocked: false,
  },
  {
    id: 'first-lead',
    name: 'Primeiro Lead',
    description: 'Qualificou seu primeiro lead',
    icon: <Target className="w-4 h-4" />,
    color: 'bg-purple-500/20 text-purple-500 border-purple-500/50',
    unlocked: false,
  },
  {
    id: 'five-leads',
    name: 'Cinco Leads',
    description: 'Qualificou 5 leads',
    icon: <Zap className="w-4 h-4" />,
    color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
    unlocked: false,
  },
  {
    id: 'first-conversion',
    name: 'Primeira Conversão',
    description: 'Converteu seu primeiro lead',
    icon: <TrendingUp className="w-4 h-4" />,
    color: 'bg-green-500/20 text-green-500 border-green-500/50',
    unlocked: false,
  },
  {
    id: 'hot-lead',
    name: 'Lead Hot',
    description: 'Qualificou um lead com score 80+',
    icon: <Flame className="w-4 h-4" />,
    color: 'bg-red-500/20 text-red-500 border-red-500/50',
    unlocked: false,
  },
  {
    id: 'power-user',
    name: 'Power User',
    description: 'Qualificou 50 leads',
    icon: <Crown className="w-4 h-4" />,
    color: 'bg-amber-500/20 text-amber-500 border-amber-500/50',
    unlocked: false,
  },
];

export function AchievementBadges({ 
  achievements = defaultAchievements, 
  compact = false 
}: AchievementBadgesProps) {
  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              title={achievement.name}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  achievement.unlocked
                    ? achievement.color
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {achievement.unlocked ? '✓' : '○'}
              </div>
            </motion.div>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">
          {unlockedCount}/{totalCount}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Achievements</h3>
        <span className="text-sm text-muted-foreground">
          {unlockedCount}/{totalCount} desbloqueados
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {achievements.map((achievement, idx) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <div
              className={`p-3 rounded-lg border transition-all ${
                achievement.unlocked
                  ? `${achievement.color} border`
                  : 'bg-muted/50 border-muted text-muted-foreground opacity-50'
              }`}
            >
              <div className="flex items-start gap-2">
                <div className="mt-0.5">{achievement.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">
                    {achievement.name}
                  </p>
                  <p className="text-xs opacity-75 line-clamp-2">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {unlockedCount > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-3 bg-green-500/10 border border-green-500/50 rounded-lg text-sm text-green-600"
        >
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            <span>
              Você desbloqueou {unlockedCount} achievement{unlockedCount > 1 ? 's' : ''}!
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
