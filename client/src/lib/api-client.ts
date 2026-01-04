const errorMessages: Record<string, string> = {
  VALIDATION_ERROR: "Dados invalidos. Por favor, verifique as informacoes.",
  UNAUTHORIZED: "Voce precisa estar autenticado.",
  FORBIDDEN: "Voce nao tem permissao para esta acao.",
  NOT_FOUND: "Recurso nao encontrado.",
  RATE_LIMIT: "Muitas solicitacoes. Aguarde um momento.",
  SERVICE_UNAVAILABLE: "Servico temporariamente indisponivel.",
  INTERNAL_ERROR: "Ocorreu um erro. Tente novamente.",
  FILE_TOO_LARGE: "Arquivo muito grande (max 25MB).",
  INVALID_FILE_TYPE: "Tipo de arquivo nao suportado.",
  QUOTA_EXCEEDED: "Limite atingido. Remova alguns itens.",
  API_KEY_MISSING: "Servico nao configurado.",
  NETWORK_ERROR: "Erro de conexao. Verifique sua internet.",
  TIMEOUT: "A operacao demorou muito. Tente novamente."
};

export class ApiError extends Error {
  code: string;
  statusCode: number;

  constructor(message: string, code: string = "INTERNAL_ERROR", statusCode: number = 500) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

export function getUserFriendlyMessage(code: string, fallback?: string): string {
  return errorMessages[code] || fallback || errorMessages.INTERNAL_ERROR;
}

interface ApiResponse<T = unknown> {
  success: boolean;
  error?: string;
  code?: string;
  data?: T;
  [key: string]: unknown;
}

interface FetchOptions extends RequestInit {
  timeout?: number;
}

export async function apiFetch<T = unknown>(
  url: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T> & T> {
  const { timeout = 30000, ...fetchOptions } = options;
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
      credentials: "include"
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      let errorData: ApiResponse;
      try {
        errorData = await response.json();
      } catch {
        errorData = {
          success: false,
          error: getUserFriendlyMessage("INTERNAL_ERROR"),
          code: "INTERNAL_ERROR"
        };
      }
      
      throw new ApiError(
        errorData.error || getUserFriendlyMessage(errorData.code || "INTERNAL_ERROR"),
        errorData.code || "INTERNAL_ERROR",
        response.status
      );
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof ApiError) {
      throw error;
    }
    
    if (error instanceof Error) {
      if (error.name === "AbortError") {
        throw new ApiError(
          getUserFriendlyMessage("TIMEOUT"),
          "TIMEOUT",
          408
        );
      }
      
      if (error.message.includes("fetch") || error.message.includes("network")) {
        throw new ApiError(
          getUserFriendlyMessage("NETWORK_ERROR"),
          "NETWORK_ERROR",
          0
        );
      }
    }
    
    throw new ApiError(
      getUserFriendlyMessage("INTERNAL_ERROR"),
      "INTERNAL_ERROR",
      500
    );
  }
}

export async function apiPost<T = unknown>(
  url: string,
  body?: unknown,
  options: FetchOptions = {}
): Promise<ApiResponse<T> & T> {
  return apiFetch<T>(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    body: body ? JSON.stringify(body) : undefined,
    ...options
  });
}

export async function apiGet<T = unknown>(
  url: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T> & T> {
  return apiFetch<T>(url, {
    method: "GET",
    ...options
  });
}

export async function apiDelete<T = unknown>(
  url: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T> & T> {
  return apiFetch<T>(url, {
    method: "DELETE",
    ...options
  });
}
