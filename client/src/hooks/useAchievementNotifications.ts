/**
 * Hook useAchievementNotifications - Notificações push para achievements
 * Mostra notificações quando usuário desbloqueia novo achievement
 */

import { useEffect, useRef } from 'react';
import { toast } from 'sonner';

interface AchievementNotification {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export function useAchievementNotifications() {
  const previousAchievementsRef = useRef<Set<string>>(new Set());

  const notifyAchievementUnlocked = (achievement: AchievementNotification) => {
    // Usar sonner para notificação
    toast.success(`🏆 Achievement Desbloqueado: ${achievement.name}`, {
      description: achievement.description,
      duration: 5000,
    });

    // Também tentar usar Notification API se disponível
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(`🏆 ${achievement.name}`, {
          body: achievement.description,
          icon: achievement.icon,
          badge: achievement.icon,
          tag: `achievement-${achievement.id}`,
          requireInteraction: false,
        });
      } catch (error) {
        console.error('Error showing notification:', error);
      }
    }
  };

  const checkAndNotifyNewAchievements = (
    currentAchievements: { id: string; name: string; description: string; unlocked: boolean }[]
  ) => {
    const unlockedAchievements = currentAchievements.filter(a => a.unlocked);
    
    unlockedAchievements.forEach(achievement => {
      if (!previousAchievementsRef.current.has(achievement.id)) {
        // Novo achievement desbloqueado!
        notifyAchievementUnlocked({
          id: achievement.id,
          name: achievement.name,
          description: achievement.description,
          icon: '🏆',
        });
        previousAchievementsRef.current.add(achievement.id);
        
        // Salvar no localStorage
        const saved = localStorage.getItem('unlockedAchievements');
        const unlockedIds = saved ? JSON.parse(saved) : [];
        if (!unlockedIds.includes(achievement.id)) {
          unlockedIds.push(achievement.id);
          localStorage.setItem('unlockedAchievements', JSON.stringify(unlockedIds));
        }
      }
    });
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch (error) {
        console.error('Error requesting notification permission:', error);
      }
    }
  };

  // Carregar achievements desbloqueados do localStorage na inicialização
  useEffect(() => {
    const saved = localStorage.getItem('unlockedAchievements');
    if (saved) {
      const unlockedIds = JSON.parse(saved);
      previousAchievementsRef.current = new Set(unlockedIds);
    }
    
    // Pedir permissão para notificações
    requestNotificationPermission();
  }, []);

  return {
    checkAndNotifyNewAchievements,
    requestNotificationPermission,
  };
}
