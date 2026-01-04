/**
 * Hook para gerar conteúdo dinâmico em tempo real com Claude
 */

import { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';

export interface DynamicContent {
  headline: string;
  description: string;
  cta: string;
  notification: string;
}

export function useDynamicContent(context: string) {
  const [content, setContent] = useState<DynamicContent>({
    headline: '',
    description: '',
    cta: '',
    notification: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const generateHeadline = trpc.automation.generateContent.useMutation();
  const generateDescription = trpc.automation.generateContent.useMutation();
  const generateCTA = trpc.automation.generateContent.useMutation();
  const generateNotification = trpc.automation.generateContent.useMutation();

  useEffect(() => {
    if (!context) return;

    setIsLoading(true);

    Promise.all([
      generateHeadline.mutateAsync({ context, type: 'headline' }),
      generateDescription.mutateAsync({ context, type: 'description' }),
      generateCTA.mutateAsync({ context, type: 'cta' }),
      generateNotification.mutateAsync({ context, type: 'notification' }),
    ])
      .then(([headline, description, cta, notification]) => {
        setContent({
          headline: headline.content,
          description: description.content,
          cta: cta.content,
          notification: notification.content,
        });
      })
      .catch(error => {
        console.error('Error generating dynamic content:', error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [context]);

  return { content, isLoading };
}
