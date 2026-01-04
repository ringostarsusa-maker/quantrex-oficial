/**
 * RAG API Endpoints
 * ChatAid-like knowledge base search and answer generation
 */

import { Router, Request, Response } from "express";
import { ragService, ingestGoogleSheet, ingestNotionPage, ingestPDF, ingestText } from "../services/rag-service";

const router = Router();

router.post("/search", async (req: Request, res: Response) => {
  try {
    const { query, topK = 5 } = req.body;
    
    if (!query) {
      return res.status(400).json({ success: false, error: "Query is required" });
    }

    const results = await ragService.search(query, topK);
    
    res.json({
      success: true,
      results: results.map(r => ({
        content: r.chunk.content,
        score: r.score,
        source: r.chunk.metadata.source,
        title: r.chunk.metadata.title,
      })),
    });
  } catch (error) {
    console.error("RAG search error:", error);
    res.status(500).json({ success: false, error: "Search failed" });
  }
});

router.post("/ask", async (req: Request, res: Response) => {
  try {
    const { question } = req.body;
    const language = (req.headers['x-user-language'] as 'pt' | 'en' | 'es') || 'pt';
    
    if (!question) {
      return res.status(400).json({ success: false, error: "Question is required" });
    }

    const response = await ragService.generateAnswer(question, language);
    
    res.json({
      success: true,
      answer: response.answer,
      sources: response.sources,
      confidence: response.confidence,
    });
  } catch (error) {
    console.error("RAG ask error:", error);
    res.status(500).json({ success: false, error: "Failed to generate answer" });
  }
});

router.post("/ingest/text", async (req: Request, res: Response) => {
  try {
    const { text, title, source } = req.body;
    
    if (!text) {
      return res.status(400).json({ success: false, error: "Text is required" });
    }

    await ingestText(text, title || 'Untitled', source || 'Manual Input');
    
    res.json({
      success: true,
      message: "Text ingested successfully",
      stats: ragService.getStats(),
    });
  } catch (error) {
    console.error("RAG ingest error:", error);
    res.status(500).json({ success: false, error: "Ingestion failed" });
  }
});

router.post("/ingest/sheet", async (req: Request, res: Response) => {
  try {
    const { data, sheetName } = req.body;
    
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({ success: false, error: "Sheet data array is required" });
    }

    await ingestGoogleSheet(data, sheetName || 'Sheet');
    
    res.json({
      success: true,
      message: "Sheet data ingested successfully",
      stats: ragService.getStats(),
    });
  } catch (error) {
    console.error("RAG sheet ingest error:", error);
    res.status(500).json({ success: false, error: "Sheet ingestion failed" });
  }
});

router.post("/ingest/notion", async (req: Request, res: Response) => {
  try {
    const { content, title, url } = req.body;
    
    if (!content) {
      return res.status(400).json({ success: false, error: "Notion content is required" });
    }

    await ingestNotionPage(content, title || 'Notion Page', url || '');
    
    res.json({
      success: true,
      message: "Notion page ingested successfully",
      stats: ragService.getStats(),
    });
  } catch (error) {
    console.error("RAG notion ingest error:", error);
    res.status(500).json({ success: false, error: "Notion ingestion failed" });
  }
});

router.post("/ingest/pdf", async (req: Request, res: Response) => {
  try {
    const { text, fileName } = req.body;
    
    if (!text) {
      return res.status(400).json({ success: false, error: "PDF text is required" });
    }

    await ingestPDF(text, fileName || 'document.pdf');
    
    res.json({
      success: true,
      message: "PDF ingested successfully",
      stats: ragService.getStats(),
    });
  } catch (error) {
    console.error("RAG PDF ingest error:", error);
    res.status(500).json({ success: false, error: "PDF ingestion failed" });
  }
});

router.get("/stats", (_req: Request, res: Response) => {
  res.json({
    success: true,
    stats: ragService.getStats(),
  });
});

router.post("/clear", (_req: Request, res: Response) => {
  ragService.clearAll();
  res.json({
    success: true,
    message: "Knowledge base cleared",
  });
});

export default router;
