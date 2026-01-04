/**
 * Hook useStreaks - Rastrear streaks de qualificação de leads
 * Multiplicadores de pontos conforme streak aumenta
 */

import { useState, useEffect } from 'react';

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastQualifiedDate: Date | null;
  multiplier: number; // 1x, 1.5x, 2x, etc
  points: number;
  nextMilestone: number; // Próximo número de dias para novo multiplicador
}

export function useStreaks() {
  const [streak, setStreak] = useState<StreakData>({
    currentStreak: 0,
    longestStreak: 0,
    lastQualifiedDate: null,
    multiplier: 1,
    points: 0,
    nextMilestone: 3,
  });

  // Carregar streak do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('userStreak');
    if (saved) {
      const data = JSON.parse(saved);
      data.lastQualifiedDate = data.lastQualifiedDate ? new Date(data.lastQualifiedDate) : null;
      setStreak(data);
    }
  }, []);

  /**
   * Calcular multiplicador baseado no streak
   */
  const calculateMultiplier = (currentStreak: number): number => {
    if (currentStreak >= 30) return 3; // 3x após 30 dias
    if (currentStreak >= 14) return 2.5; // 2.5x após 14 dias
    if (currentStreak >= 7) return 2; // 2x após 7 dias
    if (currentStreak >= 3) return 1.5; // 1.5x após 3 dias
    return 1; // 1x padrão
  };

  /**
   * Registrar qualificação de lead
   */
  const recordQualification = (basePoints: number = 10) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let newStreak = streak.currentStreak;
    let newLongestStreak = streak.longestStreak;

    if (streak.lastQualifiedDate) {
      const lastDate = new Date(streak.lastQualifiedDate);
      lastDate.setHours(0, 0, 0, 0);

      const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

      if (daysDiff === 0) {
        // Mesmo dia - não incrementar streak
        newStreak = streak.currentStreak;
      } else if (daysDiff === 1) {
        // Dia consecutivo - incrementar streak
        newStreak = streak.currentStreak + 1;
      } else {
        // Streak quebrado - reiniciar
        newStreak = 1;
      }
    } else {
      // Primeira qualificação
      newStreak = 1;
    }

    // Atualizar longest streak
    if (newStreak > newLongestStreak) {
      newLongestStreak = newStreak;
    }

    // Calcular multiplicador e pontos
    const multiplier = calculateMultiplier(newStreak);
    const earnedPoints = Math.round(basePoints * multiplier);

    // Calcular próximo milestone
    let nextMilestone = 3;
    if (newStreak >= 30) nextMilestone = 45;
    else if (newStreak >= 14) nextMilestone = 30;
    else if (newStreak >= 7) nextMilestone = 14;
    else if (newStreak >= 3) nextMilestone = 7;

    const newStreakData: StreakData = {
      currentStreak: newStreak,
      longestStreak: newLongestStreak,
      lastQualifiedDate: today,
      multiplier,
      points: streak.points + earnedPoints,
      nextMilestone,
    };

    setStreak(newStreakData);
    localStorage.setItem('userStreak', JSON.stringify(newStreakData));

    return {
      earnedPoints,
      multiplier,
      newStreak,
      milestone: newStreak === nextMilestone,
    };
  };

  /**
   * Obter status do streak
   */
  const getStreakStatus = (): string => {
    if (streak.currentStreak === 0) return 'Comece a qualificar leads para iniciar seu streak!';
    if (streak.currentStreak === 1) return '🔥 Você começou! Continue amanhã para manter seu streak.';
    if (streak.currentStreak === 3) return '🔥🔥 3 dias! Você desbloqueou 1.5x multiplicador!';
    if (streak.currentStreak === 7) return '🔥🔥🔥 Uma semana! Você desbloqueou 2x multiplicador!';
    if (streak.currentStreak === 14) return '🔥🔥🔥🔥 Duas semanas! Você desbloqueou 2.5x multiplicador!';
    if (streak.currentStreak === 30) return '🔥🔥🔥🔥🔥 Um mês! Você desbloqueou 3x multiplicador!';
    return `🔥 Streak de ${streak.currentStreak} dias! Multiplicador: ${streak.multiplier}x`;
  };

  /**
   * Resetar streak (para testes)
   */
  const resetStreak = () => {
    const newStreakData: StreakData = {
      currentStreak: 0,
      longestStreak: streak.longestStreak,
      lastQualifiedDate: null,
      multiplier: 1,
      points: streak.points,
      nextMilestone: 3,
    };
    setStreak(newStreakData);
    localStorage.setItem('userStreak', JSON.stringify(newStreakData));
  };

  return {
    streak,
    recordQualification,
    getStreakStatus,
    resetStreak,
  };
}
