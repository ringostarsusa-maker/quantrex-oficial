export const errorTranslations = {
  pt: {
    VALIDATION_ERROR: "Dados invalidos. Por favor, verifique as informacoes enviadas.",
    UNAUTHORIZED: "Voce precisa estar autenticado para acessar este recurso.",
    FORBIDDEN: "Voce nao tem permissao para acessar este recurso.",
    NOT_FOUND: "Recurso nao encontrado.",
    RATE_LIMIT: "Muitas solicitacoes. Por favor, aguarde um momento.",
    SERVICE_UNAVAILABLE: "Servico temporariamente indisponivel. Tente novamente em alguns minutos.",
    INTERNAL_ERROR: "Ocorreu um erro interno. Nossa equipe foi notificada.",
    FILE_TOO_LARGE: "Arquivo muito grande. O tamanho maximo permitido e 25MB.",
    INVALID_FILE_TYPE: "Tipo de arquivo nao suportado.",
    QUOTA_EXCEEDED: "Limite de uso excedido. Por favor, remova alguns itens.",
    API_KEY_MISSING: "Servico nao configurado. Entre em contato com o suporte.",
    TIMEOUT: "A operacao demorou muito tempo. Por favor, tente novamente.",
    NETWORK_ERROR: "Erro de conexao. Verifique sua internet.",
    DOCUMENT_LIMIT: "Limite de documentos atingido. Remova alguns antes de adicionar novos.",
    TEXT_LIMIT: "Limite de texto atingido. Remova alguns documentos."
  },
  en: {
    VALIDATION_ERROR: "Invalid data. Please check the information provided.",
    UNAUTHORIZED: "You need to be authenticated to access this resource.",
    FORBIDDEN: "You don't have permission to access this resource.",
    NOT_FOUND: "Resource not found.",
    RATE_LIMIT: "Too many requests. Please wait a moment.",
    SERVICE_UNAVAILABLE: "Service temporarily unavailable. Try again in a few minutes.",
    INTERNAL_ERROR: "An internal error occurred. Our team has been notified.",
    FILE_TOO_LARGE: "File too large. Maximum allowed size is 25MB.",
    INVALID_FILE_TYPE: "Unsupported file type.",
    QUOTA_EXCEEDED: "Usage limit exceeded. Please remove some items.",
    API_KEY_MISSING: "Service not configured. Contact support.",
    TIMEOUT: "The operation took too long. Please try again.",
    NETWORK_ERROR: "Connection error. Check your internet.",
    DOCUMENT_LIMIT: "Document limit reached. Remove some before adding new ones.",
    TEXT_LIMIT: "Text limit reached. Remove some documents."
  },
  es: {
    VALIDATION_ERROR: "Datos invalidos. Por favor, verifique la informacion enviada.",
    UNAUTHORIZED: "Necesita estar autenticado para acceder a este recurso.",
    FORBIDDEN: "No tiene permiso para acceder a este recurso.",
    NOT_FOUND: "Recurso no encontrado.",
    RATE_LIMIT: "Demasiadas solicitudes. Por favor, espere un momento.",
    SERVICE_UNAVAILABLE: "Servicio temporalmente no disponible. Intente nuevamente en unos minutos.",
    INTERNAL_ERROR: "Ocurrio un error interno. Nuestro equipo ha sido notificado.",
    FILE_TOO_LARGE: "Archivo demasiado grande. El tamano maximo permitido es 25MB.",
    INVALID_FILE_TYPE: "Tipo de archivo no soportado.",
    QUOTA_EXCEEDED: "Limite de uso excedido. Por favor, elimine algunos elementos.",
    API_KEY_MISSING: "Servicio no configurado. Contacte al soporte.",
    TIMEOUT: "La operacion tardo demasiado tiempo. Por favor, intente nuevamente.",
    NETWORK_ERROR: "Error de conexion. Verifique su internet.",
    DOCUMENT_LIMIT: "Limite de documentos alcanzado. Elimine algunos antes de agregar nuevos.",
    TEXT_LIMIT: "Limite de texto alcanzado. Elimine algunos documentos."
  }
};

export type SupportedLanguage = "pt" | "en" | "es";

export function getErrorMessage(code: string, language: SupportedLanguage = "pt"): string {
  const messages = errorTranslations[language] || errorTranslations.pt;
  return messages[code as keyof typeof messages] || messages.INTERNAL_ERROR;
}
