/**
 * Hook para automação inteligente com Gemini
 * Rastreia comportamento do usuário e executa automações
 */

import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';

export interface AutomationState {
  pageViews: string[];
  timeOnPage: number;
  interactions: string[];
  sentiment: string;
  lastAction: string;
  engagementScore: number;
}

export function useAutomation() {
  const [location] = useLocation();
  const [state, setState] = useState<AutomationState>({
    pageViews: [],
    timeOnPage: 0,
    interactions: [],
    sentiment: 'neutral',
    lastAction: 'page_load',
    engagementScore: 0,
  });

  const pageStartTime = useRef<number>(Date.now());
  const interactionCount = useRef<number>(0);
  const lastAutomationCall = useRef<number>(0);
  const hasCalledAutomation = useRef<boolean>(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const generateAutomations = trpc.automation.generateAutomations.useMutation();
  const suggestActions = trpc.automation.suggestPageActions.useMutation();

  // Initialize page views
  useEffect(() => {
    setState(prev => ({
      ...prev,
      pageViews: [location],
    }));
  }, []);

  // Rastrear tempo na página (update every 10 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setState(prev => ({
        ...prev,
        timeOnPage: Math.floor((Date.now() - pageStartTime.current) / 1000),
      }));
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  // Rastrear mudança de página
  useEffect(() => {
    const previousPage = state.pageViews[state.pageViews.length - 1];

    if (previousPage !== location) {
      setState(prev => ({
        ...prev,
        pageViews: [...prev.pageViews, location],
        timeOnPage: 0,
        lastAction: 'page_change',
      }));

      pageStartTime.current = Date.now();
      hasCalledAutomation.current = false;

      // Sugerir ações para a nova página (throttled)
      if (previousPage && previousPage !== location) {
        suggestActions.mutate({
          currentPage: location,
          previousPage,
          userHistory: state.pageViews.slice(-5),
        });
      }
    }
  }, [location]);

  // Rastrear interações (throttled)
  useEffect(() => {
    let lastInteraction = 0;
    
    const handleInteraction = () => {
      const now = Date.now();
      if (now - lastInteraction < 2000) return; // Throttle to 1 interaction per 2 seconds
      lastInteraction = now;
      
      interactionCount.current++;
      const engagementScore = Math.min(100, interactionCount.current * 5);

      setState(prev => ({
        ...prev,
        interactions: prev.interactions.slice(-10).concat([`interaction_${interactionCount.current}`]),
        engagementScore,
        lastAction: 'user_interaction',
      }));
    };

    document.addEventListener('click', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
    };
  }, []);

  // Gerar automações quando o estado muda (heavily throttled)
  useEffect(() => {
    const now = Date.now();
    const minInterval = 60000; // Minimum 60 seconds between automation calls
    
    if (
      state.timeOnPage > 15 && 
      state.engagementScore > 40 && 
      !hasCalledAutomation.current &&
      now - lastAutomationCall.current > minInterval
    ) {
      // Debounce the actual call
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      
      debounceTimer.current = setTimeout(() => {
        hasCalledAutomation.current = true;
        lastAutomationCall.current = Date.now();
        generateAutomations.mutate(state);
      }, 3000);
    }
    
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [state.engagementScore, state.timeOnPage]);

  return {
    state,
    automations: generateAutomations.data,
    suggestedActions: suggestActions.data?.actions || [],
    isLoading: generateAutomations.isPending || suggestActions.isPending,
  };
}
