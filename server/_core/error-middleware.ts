import { Request, Response, NextFunction } from "express";
import { getErrorMessage, SupportedLanguage } from "../../shared/translations/errors";

interface ErrorResponse {
  success: false;
  error: string;
  code?: string;
}

function getLanguageFromRequest(req: Request): SupportedLanguage {
  const langHeader = req.headers["x-user-language"] as string;
  if (langHeader && ["pt", "en", "es"].includes(langHeader)) {
    return langHeader as SupportedLanguage;
  }
  
  const acceptLang = req.headers["accept-language"];
  if (acceptLang) {
    const primary = acceptLang.split(",")[0]?.split("-")[0];
    if (primary && ["pt", "en", "es"].includes(primary)) {
      return primary as SupportedLanguage;
    }
  }
  
  return "pt";
}

export class AppError extends Error {
  statusCode: number;
  code: string;
  isOperational: boolean;

  constructor(message: string, statusCode: number = 500, code: string = "INTERNAL_ERROR") {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export function getUserFriendlyMessage(code: string, language: SupportedLanguage = "pt", fallback?: string): string {
  return getErrorMessage(code, language) || fallback || getErrorMessage("INTERNAL_ERROR", language);
}

export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const lang = getLanguageFromRequest(req);
  
  console.error(`[ERROR] ${new Date().toISOString()}:`, err.message);
  
  if (process.env.NODE_ENV === "development") {
    console.error("Stack:", err.stack);
  }

  if (err instanceof AppError) {
    const response: ErrorResponse = {
      success: false,
      error: getUserFriendlyMessage(err.code, lang, err.message),
      code: err.code
    };
    res.status(err.statusCode).json(response);
    return;
  }

  if (err.message?.includes("File too large")) {
    res.status(413).json({
      success: false,
      error: getUserFriendlyMessage("FILE_TOO_LARGE", lang),
      code: "FILE_TOO_LARGE"
    });
    return;
  }

  if (err.message?.includes("Tipo de archivo") || err.message?.includes("Tipo de arquivo") || err.message?.includes("file type")) {
    res.status(400).json({
      success: false,
      error: getUserFriendlyMessage("INVALID_FILE_TYPE", lang),
      code: "INVALID_FILE_TYPE"
    });
    return;
  }

  if (err.message?.includes("API_KEY") || err.message?.includes("not configured")) {
    res.status(503).json({
      success: false,
      error: getUserFriendlyMessage("API_KEY_MISSING", lang),
      code: "API_KEY_MISSING"
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: getUserFriendlyMessage("INTERNAL_ERROR", lang),
    code: "INTERNAL_ERROR"
  });
}

export function notFoundHandler(req: Request, res: Response): void {
  const lang = getLanguageFromRequest(req);
  res.status(404).json({
    success: false,
    error: getUserFriendlyMessage("NOT_FOUND", lang),
    code: "NOT_FOUND"
  });
}
