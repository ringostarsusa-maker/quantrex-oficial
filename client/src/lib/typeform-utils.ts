/**
 * Typeform Utilities
 * Helpers for Typeform integration and link generation
 */

// Typeform form ID (você pode configurar isso via env)
const TYPEFORM_FORM_ID = process.env.VITE_TYPEFORM_FORM_ID || 'default-form-id';

/**
 * Generate Typeform link with pre-filled data
 */
export function generateTypeformLink(prefillData?: Record<string, string>): string {
  const baseUrl = `https://quantrex.typeform.com/to/${TYPEFORM_FORM_ID}`;
  
  if (!prefillData || Object.keys(prefillData).length === 0) {
    return baseUrl;
  }

  // Build query parameters for pre-filling
  const params = new URLSearchParams();
  Object.entries(prefillData).forEach(([key, value]) => {
    params.append(key, value);
  });

  return `${baseUrl}?${params.toString()}`;
}

/**
 * Get Typeform link with user context
 */
export function getTypeformLinkWithContext(userEmail?: string, userName?: string): string {
  const prefillData: Record<string, string> = {};
  
  if (userEmail) {
    prefillData['email'] = userEmail;
  }
  
  if (userName) {
    prefillData['name'] = userName;
  }

  return generateTypeformLink(prefillData);
}

/**
 * Format Typeform link for chat message
 */
export function formatTypeformMessage(message: string, typeformLink: string): string {
  return `${message}\n\n📋 Preenche aqui: ${typeformLink}`;
}

/**
 * Get random Typeform CTA
 */
export function getRandomTypeformCTA(): string {
  const ctas = [
    "Preenche esse form aqui que em 24h te mostro EXATAMENTE como automatizar seu negócio.",
    "Deixa eu montar uma solução personalizada pra você. Preenche aqui que monto em 24h.",
    "Leva 2 minutos, cara. O que você tem a perder? Preenche aqui.",
    "Manda seus dados aqui que faço uma proposta personalizada pra você.",
    "Deixa eu entender melhor seu negócio. Preenche esse form que faço uma análise completa.",
  ];

  return ctas[Math.floor(Math.random() * ctas.length)];
}

/**
 * Get objection handling with Typeform
 */
export function handleObjectionWithTypeform(objection: string, typeformLink: string): string {
  const objectionHandlers: Record<string, string> = {
    'pensar': "Pô, entendo. Mas enquanto você pensa, seus concorrentes estão agindo. Deixa eu te enviar um case de estudo. Preenche aqui que mando na hora.",
    'orçamento': "Entendo, cara. Mas olha só: você gasta quanto por mês com funcionários fazendo tarefas que um robô faria? Deixa eu montar uma solução que cabe no seu bolso. Preenche aqui.",
    'depois': "Depois nunca chega, né? Deixa eu montar uma solução pra você agora. Preenche esse form que em 24h você já tá vendo resultado.",
    'preciso': "Claro! Preenche esse form que a gente conversa com calma sobre tudo.",
  };

  // Find matching objection handler
  for (const [key, response] of Object.entries(objectionHandlers)) {
    if (objection.toLowerCase().includes(key)) {
      return `${response}\n\n👉 ${typeformLink}`;
    }
  }

  // Default response
  return `Entendo perfeitamente. Deixa eu te mostrar uma solução que faz sentido pro seu negócio. Preenche aqui que conversamos sobre tudo: ${typeformLink}`;
}
