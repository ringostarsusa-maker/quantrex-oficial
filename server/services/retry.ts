/**
 * Retry Service - Retry automático com exponential backoff
 * Garante que APIs falhas sejam tentadas novamente
 */

export interface RetryOptions {
  maxRetries?: number;
  initialDelayMs?: number;
  maxDelayMs?: number;
  backoffMultiplier?: number;
  onRetry?: (attempt: number, error: Error) => void;
}

/**
 * Executar função com retry automático e exponential backoff
 * Exemplo: retryWithBackoff(() => callAPI(), { maxRetries: 3 })
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxRetries = 3,
    initialDelayMs = 1000,
    maxDelayMs = 10000,
    backoffMultiplier = 2,
    onRetry,
  } = options;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      if (attempt === maxRetries) {
        // Última tentativa falhou
        throw lastError;
      }

      // Calcular delay com exponential backoff
      const delay = Math.min(
        initialDelayMs * Math.pow(backoffMultiplier, attempt),
        maxDelayMs
      );

      // Callback para logging
      if (onRetry) {
        onRetry(attempt + 1, lastError);
      }

      // Aguardar antes de tentar novamente
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError || new Error('Retry failed');
}

/**
 * Retry com fallback - se falhar, executar função alternativa
 */
export async function retryWithFallback<T>(
  primaryFn: () => Promise<T>,
  fallbackFn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  try {
    return await retryWithBackoff(primaryFn, options);
  } catch (error) {
    return await retryWithBackoff(fallbackFn, options);
  }
}

/**
 * Retry com timeout - falha se levar muito tempo
 */
export async function retryWithTimeout<T>(
  fn: () => Promise<T>,
  timeoutMs: number = 30000,
  options: RetryOptions = {}
): Promise<T> {
  return Promise.race([
    retryWithBackoff(fn, options),
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error(`Operation timed out after ${timeoutMs}ms`)), timeoutMs)
    ),
  ]);
}

/**
 * Retry condicional - só retenta se erro é retryable
 */
export async function retryConditional<T>(
  fn: () => Promise<T>,
  isRetryable: (error: Error) => boolean,
  options: RetryOptions = {}
): Promise<T> {
  const { maxRetries = 3, initialDelayMs = 1000, backoffMultiplier = 2 } = options;

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));

      // Se erro não é retryable, falha imediatamente
      if (!isRetryable(lastError)) {
        throw lastError;
      }

      if (attempt === maxRetries) {
        throw lastError;
      }

      const delay = initialDelayMs * Math.pow(backoffMultiplier, attempt);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/**
 * Verificar se erro é retryable (ex: timeout, rate limit, server error)
 */
export function isRetryableError(error: Error): boolean {
  const message = error.message.toLowerCase();
  const retryablePatterns = [
    'timeout',
    'econnrefused',
    'econnreset',
    'etimedout',
    'rate limit',
    'too many requests',
    '429', // Rate limit status code
    '503', // Service unavailable
    '504', // Gateway timeout
    '502', // Bad gateway
    'socket hang up',
    'network error',
  ];

  return retryablePatterns.some(pattern => message.includes(pattern));
}

/**
 * Exemplo de uso:
 *
 * // Retry simples
 * const result = await retryWithBackoff(
 *   () => callClaudeAPI(),
 *   { maxRetries: 3 }
 * );
 *
 * // Retry com fallback
 * const result = await retryWithFallback(
 *   () => callElevenLabsAPI(),
 *   () => useWebSpeechAPI(),
 *   { maxRetries: 2 }
 * );
 *
 * // Retry condicional
 * const result = await retryConditional(
 *   () => callGmailAPI(),
 *   (error) => isRetryableError(error),
 *   { maxRetries: 3 }
 * );
 */
