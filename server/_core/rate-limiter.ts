import { Request, Response, NextFunction } from "express";

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore: Map<string, RateLimitEntry> = new Map();

const CLEANUP_INTERVAL = 60000;
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}, CLEANUP_INTERVAL);

interface RateLimitOptions {
  windowMs?: number;
  maxRequests?: number;
  keyGenerator?: (req: Request) => string;
}

export function createRateLimiter(options: RateLimitOptions = {}) {
  const {
    windowMs = 60000,
    maxRequests = 30,
    keyGenerator = (req: Request) => {
      const ip = req.ip || req.headers["x-forwarded-for"] || "unknown";
      const userId = (req as any).user?.id || "anonymous";
      return `${ip}:${userId}`;
    }
  } = options;

  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${keyGenerator(req)}:${req.path}`;
    const now = Date.now();
    
    let entry = rateLimitStore.get(key);
    
    if (!entry || entry.resetTime < now) {
      entry = {
        count: 1,
        resetTime: now + windowMs
      };
      rateLimitStore.set(key, entry);
      
      res.setHeader("X-RateLimit-Limit", maxRequests);
      res.setHeader("X-RateLimit-Remaining", maxRequests - 1);
      res.setHeader("X-RateLimit-Reset", Math.ceil(entry.resetTime / 1000));
      
      return next();
    }
    
    entry.count++;
    
    const remaining = Math.max(0, maxRequests - entry.count);
    res.setHeader("X-RateLimit-Limit", maxRequests);
    res.setHeader("X-RateLimit-Remaining", remaining);
    res.setHeader("X-RateLimit-Reset", Math.ceil(entry.resetTime / 1000));
    
    if (entry.count > maxRequests) {
      const retryAfter = Math.ceil((entry.resetTime - now) / 1000);
      res.setHeader("Retry-After", retryAfter);
      
      return res.status(429).json({
        success: false,
        error: "Muitas solicitacoes. Por favor, aguarde um momento.",
        code: "RATE_LIMIT",
        retryAfter
      });
    }
    
    next();
  };
}

export const aiRateLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 20
});

export const uploadRateLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 10
});

export const generalRateLimiter = createRateLimiter({
  windowMs: 60000,
  maxRequests: 100
});
