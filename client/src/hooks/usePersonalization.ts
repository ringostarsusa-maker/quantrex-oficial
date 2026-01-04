/**
 * Hook para personalização inteligente com Claude
 * Cria experiências únicas baseadas no comportamento do usuário
 */

import { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';

export interface PersonalizedExperienceState {
  contentSuggestions: string[];
  uiAdjustments: Record<string, any>;
  automatedActions: any[];
  nextSteps: string[];
}

export function usePersonalization(userBehavior: any, userProfile?: Record<string, any>) {
  const [experience, setExperience] = useState<PersonalizedExperienceState>({
    contentSuggestions: [],
    uiAdjustments: {},
    automatedActions: [],
    nextSteps: [],
  });

  const personalizeExperience = trpc.automation.personalizeExperience.useMutation({
    onSuccess: (data) => {
      setExperience(data);
      // Aplicar ajustes de UI imediatamente
      applyUIAdjustments(data.uiAdjustments);
    },
  });

  useEffect(() => {
    if (userBehavior) {
      personalizeExperience.mutate({
        ...userBehavior,
        userProfile: userProfile || {},
      });
    }
  }, [userBehavior?.engagementScore, userBehavior?.sentiment]);

  const applyUIAdjustments = (adjustments: Record<string, any>) => {
    // Aplicar ajustes CSS dinâmicos
    const root = document.documentElement;

    Object.entries(adjustments).forEach(([key, value]) => {
      if (key === 'primaryColor') {
        root.style.setProperty('--primary-color', value);
      } else if (key === 'backgroundColor') {
        root.style.setProperty('--bg-color', value);
      } else if (key === 'visibility') {
        // Controlar visibilidade de elementos
        Object.entries(value as Record<string, boolean>).forEach(([selector, visible]) => {
          // Validar que selector é uma string válida e não um número
          if (typeof selector !== 'string' || !selector.trim()) {
            return;
          }
          try {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
              (el as HTMLElement).style.display = visible ? 'block' : 'none';
            });
          } catch (e) {
            // Ignorar seletores CSS inválidos
          }
        });
      }
    });
  };

  return {
    experience,
    contentSuggestions: experience.contentSuggestions,
    uiAdjustments: experience.uiAdjustments,
    automatedActions: experience.automatedActions,
    nextSteps: experience.nextSteps,
    isLoading: personalizeExperience.isPending,
  };
}
