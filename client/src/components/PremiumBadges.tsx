/**
 * PremiumBadges - Componente para mostrar badges premium com recompensas
 */

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Crown,
  Zap,
  Gift,
  Flame,
  Star,
  Lock,
  Check,
  ArrowRight,
} from 'lucide-react';

export interface PremiumBadge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  unlocked: boolean;
  requirement: string;
  rewards: {
    discount?: number; // Percentual de desconto
    features?: string[]; // Features desbloqueadas
    points?: number; // Pontos bônus
  };
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface PremiumBadgesProps {
  badges: PremiumBadge[];
  mode?: 'compact' | 'expanded';
  onClaimReward?: (badgeId: string) => void;
}

const rarityColors = {
  common: 'bg-gray-500/20 text-gray-500 border-gray-500/50',
  rare: 'bg-blue-500/20 text-blue-500 border-blue-500/50',
  epic: 'bg-purple-500/20 text-purple-500 border-purple-500/50',
  legendary: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
};

export function PremiumBadges({ badges, mode = 'compact', onClaimReward }: PremiumBadgesProps) {
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  if (mode === 'compact') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">
            Badges Premium Desbloqueados: {unlockedCount}/{badges.length}
          </p>
          <div className="flex gap-1">
            {badges.map((badge) => (
              <motion.div
                key={badge.id}
                whileHover={{ scale: 1.1 }}
                title={badge.name}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    badge.unlocked
                      ? `${badge.color} border`
                      : 'bg-muted border border-muted-foreground/20'
                  }`}
                >
                  {badge.unlocked ? (
                    <span className="text-xs font-bold">✓</span>
                  ) : (
                    <Lock className="w-3 h-3" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Card
              className={`border ${
                badge.unlocked
                  ? `${badge.color} bg-background/50 backdrop-blur`
                  : 'border-muted-foreground/20 bg-muted/20 opacity-60'
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${badge.color}`}>
                      {badge.icon}
                    </div>
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        {badge.name}
                        <Badge
                          className={`text-xs ${
                            badge.rarity === 'legendary'
                              ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                              : badge.rarity === 'epic'
                              ? 'bg-purple-500/20 text-purple-500 border-purple-500/50'
                              : badge.rarity === 'rare'
                              ? 'bg-blue-500/20 text-blue-500 border-blue-500/50'
                              : 'bg-gray-500/20 text-gray-500 border-gray-500/50'
                          } border`}
                        >
                          {badge.rarity.toUpperCase()}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="text-xs mt-1">
                        {badge.description}
                      </CardDescription>
                    </div>
                  </div>
                  {badge.unlocked && (
                    <Check className="w-5 h-5 text-green-500" />
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                {/* Requirement */}
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium mb-1">Requisito:</p>
                  <p>{badge.requirement}</p>
                </div>

                {/* Rewards */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-foreground">Recompensas:</p>
                  <div className="space-y-1">
                    {badge.rewards.discount && (
                      <div className="flex items-center gap-2 text-xs">
                        <Gift className="w-3 h-3 text-cyan-500" />
                        <span>{badge.rewards.discount}% de desconto</span>
                      </div>
                    )}
                    {badge.rewards.points && (
                      <div className="flex items-center gap-2 text-xs">
                        <Zap className="w-3 h-3 text-yellow-500" />
                        <span>+{badge.rewards.points} pontos bônus</span>
                      </div>
                    )}
                    {badge.rewards.features && badge.rewards.features.length > 0 && (
                      <div className="space-y-1">
                        {badge.rewards.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-xs">
                            <Star className="w-3 h-3 text-purple-500" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                {badge.unlocked && (
                  <Button
                    onClick={() => onClaimReward?.(badge.id)}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold text-xs h-8"
                  >
                    Reivindicar Recompensa
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                )}
                {!badge.unlocked && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock className="w-3 h-3" />
                    <span>Bloqueado - Continue qualificando leads</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
