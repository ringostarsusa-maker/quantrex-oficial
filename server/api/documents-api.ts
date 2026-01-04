import { Router, Request, Response } from "express";
import multer from "multer";
import { requireAuth, AuthenticatedRequest } from "../_core/authMiddleware";
import { 
  processDocument, 
  getDocument, 
  getUserDocuments, 
  deleteDocument 
} from "../services/document-store";
import { 
  analyzeDocuments, 
  generateDocumentSummary, 
  compareDocuments 
} from "../services/document-analysis";
import { synthesizeSpeech, isTTSAvailable } from "../services/google-tts";
import {
  isGoogleDriveConnected,
  listDriveFiles,
  downloadDriveFile,
  uploadToDrive
} from "../services/google-drive-client";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 10
  },
  fileFilter: (_req, file, cb) => {
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "text/csv",
      "text/plain",
      "text/markdown"
    ];
    const allowedExtensions = [".pdf", ".xlsx", ".xls", ".csv", ".txt", ".md"];
    
    const ext = file.originalname.toLowerCase().slice(file.originalname.lastIndexOf("."));
    
    if (allowedTypes.includes(file.mimetype) || allowedExtensions.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Tipo de arquivo nao suportado: ${file.mimetype}`));
    }
  }
});

router.post("/upload", requireAuth, upload.array("files", 10), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Nenhum arquivo enviado"
      });
    }

    const userId = req.user?.id || "anonymous";
    const results = [];

    for (const file of files) {
      try {
        const doc = await processDocument(userId, file);
        results.push({
          id: doc.id,
          name: doc.originalName,
          size: doc.size,
          type: doc.metadata.type,
          success: true
        });
      } catch (error) {
        results.push({
          name: file.originalname,
          success: false,
          error: error instanceof Error ? error.message : "Erro ao processar arquivo"
        });
      }
    }

    return res.json({
      success: true,
      documents: results
    });
  } catch (error) {
    console.error("Upload error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao fazer upload dos arquivos"
    });
  }
});

router.get("/list", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id || "anonymous";
    const documents = getUserDocuments(userId);

    return res.json({
      success: true,
      documents: documents.map(doc => ({
        id: doc.id,
        name: doc.originalName,
        size: doc.size,
        type: doc.metadata.type,
        uploadedAt: doc.uploadedAt
      }))
    });
  } catch (error) {
    console.error("List documents error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao listar documentos"
    });
  }
});

router.delete("/:docId", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id || "anonymous";
    const { docId } = req.params;

    const success = deleteDocument(userId, docId);

    if (!success) {
      return res.status(404).json({
        success: false,
        error: "Documento nao encontrado"
      });
    }

    return res.json({
      success: true,
      message: "Documento removido"
    });
  } catch (error) {
    console.error("Delete document error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao remover documento"
    });
  }
});

router.post("/chat", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { question, documentIds, requestAudio } = req.body;
    
    if (!question || typeof question !== "string") {
      return res.status(400).json({
        success: false,
        error: "Pergunta e obrigatoria"
      });
    }

    const userId = req.user?.id || "anonymous";
    const userDocs = getUserDocuments(userId);
    
    let docsToAnalyze = userDocs;
    if (documentIds && Array.isArray(documentIds) && documentIds.length > 0) {
      docsToAnalyze = userDocs.filter(d => documentIds.includes(d.id));
    }

    const result = await analyzeDocuments(question, docsToAnalyze);

    let audioBase64: string | null = null;
    if (requestAudio && isTTSAvailable()) {
      try {
        const audioBuffer = await synthesizeSpeech(result.response.substring(0, 5000));
        audioBase64 = audioBuffer.toString("base64");
      } catch (ttsError) {
        console.error("TTS error:", ttsError);
      }
    }

    return res.json({
      success: true,
      response: result.response,
      documentsUsed: result.documentsUsed,
      audio: audioBase64,
      audioMimeType: audioBase64 ? "audio/mp3" : null
    });
  } catch (error) {
    console.error("Document chat error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao analisar documentos"
    });
  }
});

router.post("/summary", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { documentIds, style, requestAudio } = req.body;
    
    const userId = req.user?.id || "anonymous";
    const userDocs = getUserDocuments(userId);
    
    let docsToSummarize = userDocs;
    if (documentIds && Array.isArray(documentIds) && documentIds.length > 0) {
      docsToSummarize = userDocs.filter(d => documentIds.includes(d.id));
    }

    const summary = await generateDocumentSummary(docsToSummarize, style || "podcast");

    let audioBase64: string | null = null;
    if (requestAudio && isTTSAvailable()) {
      try {
        const audioBuffer = await synthesizeSpeech(summary.substring(0, 5000));
        audioBase64 = audioBuffer.toString("base64");
      } catch (ttsError) {
        console.error("TTS error:", ttsError);
      }
    }

    return res.json({
      success: true,
      summary,
      audio: audioBase64,
      audioMimeType: audioBase64 ? "audio/mp3" : null
    });
  } catch (error) {
    console.error("Summary generation error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao gerar resumo"
    });
  }
});

router.post("/compare", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { documentIds, focusAreas } = req.body;
    
    if (!documentIds || !Array.isArray(documentIds) || documentIds.length < 2) {
      return res.status(400).json({
        success: false,
        error: "Selecione pelo menos 2 documentos para comparar"
      });
    }

    const userId = req.user?.id || "anonymous";
    const userDocs = getUserDocuments(userId);
    const docsToCompare = userDocs.filter(d => documentIds.includes(d.id));

    if (docsToCompare.length < 2) {
      return res.status(400).json({
        success: false,
        error: "Documentos nao encontrados"
      });
    }

    const comparison = await compareDocuments(docsToCompare, focusAreas);

    return res.json({
      success: true,
      comparison
    });
  } catch (error) {
    console.error("Document comparison error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao comparar documentos"
    });
  }
});

router.get("/drive/status", requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const connected = await isGoogleDriveConnected();
    return res.json({
      success: true,
      connected
    });
  } catch (error) {
    return res.json({
      success: true,
      connected: false
    });
  }
});

router.get("/drive/files", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const folderId = req.query.folderId as string | undefined;
    const files = await listDriveFiles(folderId);

    return res.json({
      success: true,
      files
    });
  } catch (error) {
    console.error("Drive list error:", error);
    return res.status(503).json({
      success: false,
      error: "Google Drive nao conectado"
    });
  }
});

router.post("/drive/import", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { fileId } = req.body;
    
    if (!fileId) {
      return res.status(400).json({
        success: false,
        error: "ID do arquivo e obrigatorio"
      });
    }

    const { content, name, mimeType } = await downloadDriveFile(fileId);
    
    const userId = req.user?.id || "anonymous";
    const mockFile = {
      buffer: content,
      originalname: name,
      mimetype: mimeType,
      size: content.length
    } as Express.Multer.File;

    const doc = await processDocument(userId, mockFile);

    return res.json({
      success: true,
      document: {
        id: doc.id,
        name: doc.originalName,
        size: doc.size,
        type: doc.metadata.type
      }
    });
  } catch (error) {
    console.error("Drive import error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao importar do Google Drive"
    });
  }
});

router.post("/drive/export", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { content, filename, folderId } = req.body;
    
    if (!content || !filename) {
      return res.status(400).json({
        success: false,
        error: "Conteudo e nome do arquivo sao obrigatorios"
      });
    }

    const result = await uploadToDrive(filename, content, "text/plain", folderId);

    return res.json({
      success: true,
      fileId: result.id,
      webViewLink: result.webViewLink
    });
  } catch (error) {
    console.error("Drive export error:", error);
    return res.status(500).json({
      success: false,
      error: "Erro ao exportar para Google Drive"
    });
  }
});

export default router;
