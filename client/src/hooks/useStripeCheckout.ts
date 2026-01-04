/**
 * Hook para integração com Stripe Checkout
 * Gerencia criação de sessões de checkout e redirecionamento com tratamento de erros robusto
 */

import { useState, useCallback } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

export function useStripeCheckout() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createCheckoutSession = trpc.stripeCheckout.createCheckoutSession.useMutation({
    onSuccess: (data) => {
      if (data.success && data.url) {
        // Redirecionar para Stripe Checkout
        window.location.href = data.url;
      } else if (data.success && data.redirectUrl) {
        // Redirecionar para página de contato (Enterprise)
        window.location.href = data.redirectUrl;
      } else {
        // Erro do servidor mas sucesso HTTP - mostrar mensagem genérica
        const userMessage = 'Desculpe, houve um problema ao processar seu pagamento. Tente novamente.';
        setError(userMessage);
        toast.error(userMessage);
        setIsLoading(false);
      }
    },
    onError: (err) => {
      // Erro de rede ou API - mostrar mensagem genérica
      const userMessage = 'Desculpe, houve um problema ao processar seu pagamento. Tente novamente.';
      setError(userMessage);
      toast.error(userMessage);
      console.error('[Checkout Error]', err.message);
      setIsLoading(false);
    },
  });

  const handleCheckout = useCallback(
    async (
      planId: 'startup' | 'professional' | 'enterprise',
      email?: string
    ) => {
      // Validação básica
      if (!email) {
        setError('Email é obrigatório');
        return;
      }

      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError('Email inválido');
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const successUrl = `${window.location.origin}/dashboard?session_id={CHECKOUT_SESSION_ID}`;
        const cancelUrl = `${window.location.origin}/pricing`;

        await createCheckoutSession.mutateAsync({
          planId,
          email,
          successUrl,
          cancelUrl,
        });
      } catch (err) {
        // Erro já foi tratado no onError, mas garantir que isLoading seja resetado
        setIsLoading(false);
      }
    },
    [createCheckoutSession]
  );

  return {
    handleCheckout,
    isLoading: isLoading || createCheckoutSession.isPending,
    error,
    clearError: () => setError(null),
  };
}
