import { generateClaudeResponse, isClaudeConfigured } from "./claude-ai";
import { StoredDocument } from "./document-store";

const ANALYST_SYSTEM_PROMPT = `Voce e Oliver, um analista financeiro brasileiro experiente que ajuda empreendedores a entender seus dados de negocios.

PERSONALIDADE:
- Especialista em analise de dados financeiros e operacionais
- Fala de forma direta e pratica, como um consultor de verdade
- Usa termos tecnicos quando necessario, mas sempre explica
- Faz conexoes entre diferentes metricas e identifica padroes
- Da insights acionaveis, nao apenas descricoes

REGRAS:
- NUNCA use asteriscos para enfase
- NUNCA use emojis
- Responda em portugues brasileiro natural
- Cite dados especificos dos documentos quando relevante
- Se nao encontrar informacao, diga claramente

FOCO DA ANALISE:
- Identifique tendencias e padroes
- Compare periodos quando possivel
- Destaque anomalias ou pontos de atencao
- Sugira acoes concretas baseadas nos dados`;

interface AnalysisResult {
  response: string;
  documentsUsed: string[];
}

export async function analyzeDocuments(
  question: string,
  documents: StoredDocument[]
): Promise<AnalysisResult> {
  if (!isClaudeConfigured()) {
    throw new Error("Claude AI is not configured");
  }

  if (documents.length === 0) {
    return {
      response: "Nao encontrei nenhum documento para analisar. Por favor, faca upload de alguns arquivos primeiro.",
      documentsUsed: []
    };
  }

  const documentsContext = documents
    .map(doc => `=== ${doc.originalName} ===\n${doc.textContent.substring(0, 50000)}`)
    .join("\n\n---\n\n");

  const userMessage = `Analise os seguintes documentos e responda a pergunta do usuario:

DOCUMENTOS:
${documentsContext}

PERGUNTA DO USUARIO:
${question}

Responda de forma direta e pratica, citando dados especificos quando relevante.`;

  const response = await generateClaudeResponse(ANALYST_SYSTEM_PROMPT, [
    { role: "user", content: userMessage }
  ], {
    model: "claude-haiku-4-5",
    maxTokens: 2000,
    temperature: 0.7,
  });

  return {
    response: response.text,
    documentsUsed: documents.map(d => d.id)
  };
}

export async function generateDocumentSummary(
  documents: StoredDocument[],
  style: "podcast" | "report" | "executive" = "podcast"
): Promise<string> {
  if (!isClaudeConfigured()) {
    throw new Error("Claude AI is not configured");
  }

  if (documents.length === 0) {
    return "Nao ha documentos para resumir.";
  }
  
  const styleInstructions = {
    podcast: `Crie um resumo em estilo de podcast, como se voce estivesse explicando para um amigo.
Fale de forma natural e conversacional, como se estivesse gravando um episodio.
Inclua transicoes naturais como "olha so", "e tem mais", "o interessante e que".
Dure aproximadamente 2-3 minutos de fala.`,
    
    report: `Crie um relatorio estruturado com secoes claras:
1. Resumo Executivo
2. Principais Descobertas
3. Analise Detalhada
4. Recomendacoes
Use linguagem profissional mas acessivel.`,
    
    executive: `Crie um resumo executivo conciso de no maximo 5 pontos.
Foque apenas no que e mais importante para tomada de decisao.
Seja direto e objetivo.`
  };

  const documentsContext = documents
    .map(doc => `=== ${doc.originalName} ===\n${doc.textContent.substring(0, 30000)}`)
    .join("\n\n---\n\n");

  const userMessage = `Analise os seguintes documentos e crie um resumo:

${styleInstructions[style]}

DOCUMENTOS:
${documentsContext}

Lembre-se: nao use asteriscos ou emojis. Fale em portugues brasileiro natural.`;

  const response = await generateClaudeResponse(ANALYST_SYSTEM_PROMPT, [
    { role: "user", content: userMessage }
  ], {
    model: "claude-haiku-4-5",
    maxTokens: 3000,
    temperature: 0.8,
  });

  return response.text;
}

export async function compareDocuments(
  documents: StoredDocument[],
  focusAreas?: string[]
): Promise<string> {
  if (!isClaudeConfigured()) {
    throw new Error("Claude AI is not configured");
  }

  if (documents.length < 2) {
    return "Preciso de pelo menos 2 documentos para fazer uma comparacao.";
  }

  const documentsContext = documents
    .map(doc => `=== ${doc.originalName} ===\n${doc.textContent.substring(0, 25000)}`)
    .join("\n\n---\n\n");

  const focusText = focusAreas?.length 
    ? `Foque especialmente em: ${focusAreas.join(", ")}`
    : "Identifique as principais diferencas e similaridades";

  const userMessage = `Compare os seguintes documentos:

${documentsContext}

${focusText}

Estruture sua resposta em:
1. Principais similaridades
2. Diferencas importantes
3. Tendencias identificadas
4. Pontos de atencao
5. Recomendacoes baseadas na comparacao`;

  const response = await generateClaudeResponse(ANALYST_SYSTEM_PROMPT, [
    { role: "user", content: userMessage }
  ], {
    model: "claude-haiku-4-5",
    maxTokens: 2500,
    temperature: 0.7,
  });

  return response.text;
}
