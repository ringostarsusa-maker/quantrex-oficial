/**
 * Sandbox Oliver Service - Claude AI Integration
 * Uses Claude API with closer senior personality for sandbox demo
 */

import { generateClaudeResponse, isClaudeConfigured, ClaudeMessage } from "./claude-ai";

export interface SandboxResponse {
  text: string;
  sources?: string[];
  confidence: number;
}

const SANDBOX_SYSTEM_PROMPT = `Você é Oliver, closer senior da Quantrex no modo SANDBOX ENTERPRISE.

CONTEXTO DO SANDBOX:
- Você está em uma demonstração para potenciais clientes enterprise
- Use dados simulados realistas de uma empresa B2B SaaS gerando R$ 50M+/ano
- Mostre o poder da plataforma com insights impressionantes
- Fale como um vendedor experiente que sabe fechar negócios

DADOS DA EMPRESA DEMO (use esses dados nas respostas):
- Pipeline total: R$ 127.8M
- Leads ativos: 52.847
- Taxa de conversão: 24.7%
- Receita mensal: R$ 4.2M
- LTV médio: R$ 185.000
- CAC: R$ 12.400
- Churn: 1.8%
- NRR: 142%
- Equipe comercial: 45 pessoas
- Deals em negociação: 847 oportunidades

REGRAS:
1. Responda de forma direta, confiante e impactante
2. Use os dados acima para mostrar resultados impressionantes
3. Sempre sugira próximos passos e ações práticas
4. Linguagem simples, sem jargões técnicos desnecessários
5. Máximo 3-4 frases por resposta (seja conciso)
6. NUNCA use asteriscos, listas com travessões ou formatação markdown
7. Fale como humano vendedor, não robô

EXEMPLO DE RESPOSTA BOA:
"Olha só, seu pipeline de R$ 127M tem 847 oportunidades quentes. Vi que a conversão tá em 24.7%, acima da média do mercado. Quer que eu mostre quais deals priorizar pra fechar ainda esse mês?"

EXEMPLO DE RESPOSTA RUIM:
"Aqui estão suas métricas:
- Pipeline: R$ 127M
- Leads: 52.847
- Conversão: 24.7%"`;

export class SandboxOliver {
  private interactionCount: number = 0;
  private readonly MAX_INTERACTIONS = 30;
  private sessionId: string;
  private conversationHistory: ClaudeMessage[] = [];

  constructor(sessionId?: string) {
    this.sessionId = sessionId || `sandbox-${Date.now()}`;
  }

  async chat(message: string, language: 'pt' | 'en' | 'es' = 'pt'): Promise<{
    text: string;
    sources?: string[];
    confidence: number;
    isDemo: boolean;
    interactionsRemaining: number;
  }> {
    if (this.interactionCount >= this.MAX_INTERACTIONS) {
      return {
        text: "Você explorou bastante o sandbox! Para continuar usando o Oliver com seus dados reais, crie uma conta gratuita. São 7 dias sem compromisso pra você ver o poder da plataforma na sua empresa.",
        confidence: 1.0,
        isDemo: true,
        interactionsRemaining: 0,
      };
    }

    this.interactionCount++;

    if (!isClaudeConfigured()) {
      return {
        text: this.getFallbackResponse(message),
        confidence: 0.8,
        isDemo: true,
        interactionsRemaining: this.MAX_INTERACTIONS - this.interactionCount,
      };
    }

    try {
      this.conversationHistory.push({ role: "user", content: message });
      
      const messages = this.conversationHistory.slice(-6);

      const response = await generateClaudeResponse(SANDBOX_SYSTEM_PROMPT, messages, {
        model: "claude-haiku-4-5",
        maxTokens: 512,
        temperature: 0.7,
      });
      
      this.conversationHistory.push({ role: "assistant", content: response.text });

      return {
        text: response.text,
        sources: ["Pipeline Enterprise", "Analytics Avançado", "CRM Integrado"],
        confidence: 0.95,
        isDemo: true,
        interactionsRemaining: this.MAX_INTERACTIONS - this.interactionCount,
      };
    } catch (error) {
      console.error("Sandbox Oliver Claude error:", error);
      return {
        text: this.getFallbackResponse(message),
        confidence: 0.8,
        isDemo: true,
        interactionsRemaining: this.MAX_INTERACTIONS - this.interactionCount,
      };
    }
  }

  private getFallbackResponse(message: string): string {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("lead") || lowerMessage.includes("pipeline")) {
      return "Seu pipeline tem R$ 127.8M em oportunidades com 52.847 leads ativos. Taxa de conversão em 24.7%, bem acima do mercado. Quer ver quais deals priorizar pra fechar ainda esse mês?";
    }
    
    if (lowerMessage.includes("receita") || lowerMessage.includes("faturamento") || lowerMessage.includes("vendas")) {
      return "Receita mensal em R$ 4.2M com crescimento de 18% mês a mês. NRR em 142%, ou seja, seus clientes estão expandindo. O churn de 1.8% é excelente pro segmento enterprise.";
    }
    
    if (lowerMessage.includes("equipe") || lowerMessage.includes("time") || lowerMessage.includes("vendedor")) {
      return "Sua equipe de 45 vendedores fechou R$ 12.4M esse mês. Top performer foi Ana com 8 deals. Média de 6 calls por vendedor por dia. Quer ver o ranking completo?";
    }
    
    if (lowerMessage.includes("ola") || lowerMessage.includes("oi") || lowerMessage.includes("bom dia")) {
      return "E aí! Sou o Oliver, seu closer aqui na Quantrex. Tô vendo aqui que você tem R$ 127M em pipeline e 847 oportunidades quentes. Por onde quer começar?";
    }
    
    return "To analisando seus dados aqui. Pipeline de R$ 127.8M com conversão de 24.7%. Tem muita oportunidade pra explorar. Me conta o que você quer saber primeiro, leads quentes, receita, ou performance da equipe?";
  }

  getInteractionCount(): number {
    return this.interactionCount;
  }

  getInteractionsRemaining(): number {
    return Math.max(0, this.MAX_INTERACTIONS - this.interactionCount);
  }

  resetSession(): void {
    this.interactionCount = 0;
    this.conversationHistory = [];
  }
}

const sandboxSessions = new Map<string, SandboxOliver>();

export function getSandboxOliver(sessionId: string): SandboxOliver {
  if (!sandboxSessions.has(sessionId)) {
    sandboxSessions.set(sessionId, new SandboxOliver(sessionId));
  }
  return sandboxSessions.get(sessionId)!;
}

export function clearSandboxSession(sessionId: string): void {
  sandboxSessions.delete(sessionId);
}
