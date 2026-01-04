/**
 * RAG Service - Retrieval Augmented Generation
 * ChatAid-like functionality using Claude
 * Cost-effective alternative: ~$10-50/month vs $699/month
 */

import { generateClaudeResponse, isClaudeConfigured } from "./claude-ai";

interface Document {
  id: string;
  content: string;
  metadata: {
    source: string;
    type: 'sheet' | 'notion' | 'pdf' | 'text' | 'website';
    title?: string;
    url?: string;
    lastUpdated?: Date;
  };
}

interface DocumentChunk {
  id: string;
  documentId: string;
  content: string;
  embedding?: number[];
  metadata: Document['metadata'];
}

interface SearchResult {
  chunk: DocumentChunk;
  score: number;
}

interface RAGResponse {
  answer: string;
  sources: Array<{
    title: string;
    source: string;
    excerpt: string;
  }>;
  confidence: number;
}

class RAGService {
  private documents: Map<string, Document> = new Map();
  private chunks: DocumentChunk[] = [];
  private embeddings: Map<string, number[]> = new Map();
  private chunkSize = 1000;
  private chunkOverlap = 200;

  private splitText(text: string): string[] {
    const chunks: string[] = [];
    let start = 0;
    
    while (start < text.length) {
      let end = start + this.chunkSize;
      
      if (end < text.length) {
        const lastPeriod = text.lastIndexOf('.', end);
        const lastNewline = text.lastIndexOf('\n', end);
        const breakPoint = Math.max(lastPeriod, lastNewline);
        
        if (breakPoint > start + this.chunkSize / 2) {
          end = breakPoint + 1;
        }
      }
      
      chunks.push(text.slice(start, end).trim());
      start = end - this.chunkOverlap;
    }
    
    return chunks.filter(chunk => chunk.length > 0);
  }

  async ingestDocument(doc: Document): Promise<void> {
    this.documents.set(doc.id, doc);

    const textChunks = this.splitText(doc.content);
    
    for (let i = 0; i < textChunks.length; i++) {
      const chunk: DocumentChunk = {
        id: `${doc.id}-chunk-${i}`,
        documentId: doc.id,
        content: textChunks[i],
        metadata: doc.metadata,
      };

      const embedding = this.simpleEmbedding(textChunks[i]);
      chunk.embedding = embedding;
      this.embeddings.set(chunk.id, embedding);

      this.chunks.push(chunk);
    }
  }

  async ingestMultiple(docs: Document[]): Promise<void> {
    for (const doc of docs) {
      await this.ingestDocument(doc);
    }
  }

  private simpleEmbedding(text: string): number[] {
    const words = text.toLowerCase().split(/\s+/);
    const embedding = new Array(256).fill(0);
    
    for (const word of words) {
      for (let i = 0; i < word.length && i < 256; i++) {
        embedding[i] += word.charCodeAt(i) / 256;
      }
    }

    const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
    return embedding.map(val => val / (magnitude || 1));
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) return 0;
    
    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;
    
    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      magnitudeA += a[i] * a[i];
      magnitudeB += b[i] * b[i];
    }
    
    return dotProduct / (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB) || 1);
  }

  async search(query: string, topK: number = 5): Promise<SearchResult[]> {
    const queryEmbedding = this.simpleEmbedding(query);
    
    const results: SearchResult[] = [];
    
    for (const chunk of this.chunks) {
      const chunkEmbedding = chunk.embedding || this.embeddings.get(chunk.id);
      if (!chunkEmbedding) continue;
      
      const score = this.cosineSimilarity(queryEmbedding, chunkEmbedding);
      results.push({ chunk, score });
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, topK);
  }

  async generateAnswer(query: string, language: 'pt' | 'en' | 'es' = 'pt'): Promise<RAGResponse> {
    const searchResults = await this.search(query, 5);
    
    if (searchResults.length === 0) {
      return this.generateFallbackAnswer(query, language);
    }

    const context = searchResults
      .map((r, i) => `[${i + 1}] ${r.chunk.content}`)
      .join('\n\n');

    const sources = searchResults.map(r => ({
      title: r.chunk.metadata.title || r.chunk.metadata.source,
      source: r.chunk.metadata.source,
      excerpt: r.chunk.content.slice(0, 150) + '...',
    }));

    if (!isClaudeConfigured()) {
      return {
        answer: this.generateSimpleAnswer(query, searchResults, language),
        sources,
        confidence: 0.7,
      };
    }

    try {
      const languagePrompts = {
        pt: 'Responda em português brasileiro.',
        en: 'Respond in English.',
        es: 'Responde en español.',
      };

      const systemPrompt = `${languagePrompts[language]}
Você é um assistente de negócios inteligente. Use o contexto abaixo para responder a pergunta do usuário.
Se a informação não estiver no contexto, diga que não tem dados suficientes e sugira onde o usuário pode encontrar.
Responda de forma clara e útil, citando as fontes quando relevante.`;

      const userMessage = `Contexto:
${context}

Pergunta: ${query}`;

      const response = await generateClaudeResponse(systemPrompt, [
        { role: "user", content: userMessage }
      ], {
        model: "claude-haiku-4-5",
        maxTokens: 1024,
        temperature: 0.7,
      });

      return {
        answer: response.text,
        sources,
        confidence: Math.max(...searchResults.map(r => r.score)),
      };
    } catch (error) {
      console.error('Claude generation failed:', error);
      return {
        answer: this.generateSimpleAnswer(query, searchResults, language),
        sources,
        confidence: 0.5,
      };
    }
  }

  private generateFallbackAnswer(query: string, language: 'pt' | 'en' | 'es'): RAGResponse {
    const messages = {
      pt: 'Não encontrei informações específicas sobre isso nos dados conectados. Você pode conectar mais fontes de dados ou reformular sua pergunta.',
      en: 'I couldn\'t find specific information about this in the connected data. You can connect more data sources or rephrase your question.',
      es: 'No encontré información específica sobre esto en los datos conectados. Puedes conectar más fuentes de datos o reformular tu pregunta.',
    };

    return {
      answer: messages[language],
      sources: [],
      confidence: 0,
    };
  }

  private generateSimpleAnswer(query: string, results: SearchResult[], language: 'pt' | 'en' | 'es'): string {
    const topResult = results[0];
    const intro = {
      pt: 'Com base nos dados disponíveis:',
      en: 'Based on available data:',
      es: 'Según los datos disponibles:',
    };

    return `${intro[language]}\n\n${topResult.chunk.content}\n\n(Fonte: ${topResult.chunk.metadata.source})`;
  }

  getDocumentCount(): number {
    return this.documents.size;
  }

  getChunkCount(): number {
    return this.chunks.length;
  }

  getStats(): { documents: number; chunks: number; sources: string[] } {
    const sources = [...new Set(this.chunks.map(c => c.metadata.source))];
    return {
      documents: this.documents.size,
      chunks: this.chunks.length,
      sources,
    };
  }

  clearAll(): void {
    this.documents.clear();
    this.chunks = [];
    this.embeddings.clear();
  }
}

export const ragService = new RAGService();

export async function ingestGoogleSheet(sheetData: Record<string, any>[], sheetName: string): Promise<void> {
  const content = sheetData.map(row => 
    Object.entries(row).map(([k, v]) => `${k}: ${v}`).join(', ')
  ).join('\n');

  await ragService.ingestDocument({
    id: `sheet-${sheetName}-${Date.now()}`,
    content,
    metadata: {
      source: `Google Sheets: ${sheetName}`,
      type: 'sheet',
      title: sheetName,
      lastUpdated: new Date(),
    },
  });
}

export async function ingestNotionPage(pageContent: string, pageTitle: string, pageUrl: string): Promise<void> {
  await ragService.ingestDocument({
    id: `notion-${Date.now()}`,
    content: pageContent,
    metadata: {
      source: 'Notion',
      type: 'notion',
      title: pageTitle,
      url: pageUrl,
      lastUpdated: new Date(),
    },
  });
}

export async function ingestPDF(pdfText: string, fileName: string): Promise<void> {
  await ragService.ingestDocument({
    id: `pdf-${Date.now()}`,
    content: pdfText,
    metadata: {
      source: `PDF: ${fileName}`,
      type: 'pdf',
      title: fileName,
      lastUpdated: new Date(),
    },
  });
}

export async function ingestText(text: string, title: string, source: string): Promise<void> {
  await ragService.ingestDocument({
    id: `text-${Date.now()}`,
    content: text,
    metadata: {
      source,
      type: 'text',
      title,
      lastUpdated: new Date(),
    },
  });
}
