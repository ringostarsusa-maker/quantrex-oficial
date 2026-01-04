import { z } from "zod";

const envSchema = z.object({
  AI_INTEGRATIONS_ANTHROPIC_API_KEY: z.string().min(1).optional(),
  AI_INTEGRATIONS_ANTHROPIC_BASE_URL: z.string().url().optional(),
  GEMINI_API_KEY: z.string().min(1).optional(),
  GOOGLE_TTS_API_KEY: z.string().min(1).optional(),
  
  DATABASE_URL: z.string().url().optional(),
  
  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  
  VITE_SUPABASE_URL: z.string().url().optional(),
  VITE_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  
  VITE_OAUTH_PORTAL_URL: z.string().url().optional(),
  VITE_APP_ID: z.string().min(1).optional(),
  OAUTH_SERVER_URL: z.string().url().optional(),
  
  PORT: z.string().regex(/^\d+$/).optional().default("5000"),
  NODE_ENV: z.enum(["development", "production", "test"]).optional().default("development")
});

export type EnvConfig = z.infer<typeof envSchema>;

export interface ServiceStatus {
  name: string;
  configured: boolean;
  required: boolean;
  description: string;
}

export function validateEnv(): { valid: boolean; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  const result = envSchema.safeParse(process.env);
  
  if (!result.success) {
    for (const issue of result.error.issues) {
      const path = issue.path.join(".");
      errors.push(`${path}: ${issue.message}`);
    }
  }

  const hasClaudeAI = !!(process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY && process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL);
  if (!hasClaudeAI) {
    warnings.push("Claude AI nao configurado - Oliver e analise de documentos desabilitados");
  }

  if (!process.env.DATABASE_URL) {
    warnings.push("DATABASE_URL nao configurada - usando armazenamento em memoria (dados perdidos ao reiniciar)");
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}

export function getServiceStatuses(): ServiceStatus[] {
  const hasClaudeAI = !!(process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY && process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL);
  
  return [
    {
      name: "Claude AI",
      configured: hasClaudeAI,
      required: false,
      description: "Inteligencia artificial para Oliver e analise de documentos"
    },
    {
      name: "Google TTS",
      configured: !!(process.env.GOOGLE_TTS_API_KEY || process.env.GEMINI_API_KEY),
      required: false,
      description: "Sintese de voz para respostas de audio"
    },
    {
      name: "Banco de Dados",
      configured: !!process.env.DATABASE_URL,
      required: false,
      description: "Armazenamento persistente de dados (PostgreSQL local)"
    },
    {
      name: "Stripe",
      configured: !!process.env.STRIPE_SECRET_KEY,
      required: false,
      description: "Processamento de pagamentos"
    },
    {
      name: "Supabase",
      configured: !!(process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY),
      required: false,
      description: "Gerenciamento de leads e dados (opcional)"
    },
    {
      name: "OAuth",
      configured: !!(process.env.VITE_OAUTH_PORTAL_URL && process.env.VITE_APP_ID),
      required: false,
      description: "Autenticacao de usuarios"
    }
  ];
}

export function logStartupStatus(): void {
  console.log("\n=== Quantrex Status ===\n");
  
  const validation = validateEnv();
  
  if (validation.errors.length > 0) {
    console.log("ERROS:");
    validation.errors.forEach(e => console.log(`  - ${e}`));
  }
  
  if (validation.warnings.length > 0) {
    console.log("\nAVISOS:");
    validation.warnings.forEach(w => console.log(`  - ${w}`));
  }
  
  console.log("\nSERVICOS:");
  const services = getServiceStatuses();
  services.forEach(s => {
    const status = s.configured ? "OK" : "NAO CONFIGURADO";
    const icon = s.configured ? "+" : "-";
    console.log(`  [${icon}] ${s.name}: ${status}`);
  });
  
  console.log("\n========================\n");
}
