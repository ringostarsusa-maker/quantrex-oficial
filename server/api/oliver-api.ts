import { Router, Request, Response } from "express";
import { getOliverResponse, clearConversation, OliverLanguage } from "../services/oliver-brain";
import { synthesizeSpeech, isTTSAvailable } from "../services/google-tts";
import { requireAuth, AuthenticatedRequest } from "../_core/authMiddleware";

const router = Router();

function getLanguageFromRequest(req: Request): OliverLanguage {
  const langHeader = req.headers["x-user-language"] as string;
  if (langHeader && ["pt", "en", "es"].includes(langHeader)) {
    return langHeader as OliverLanguage;
  }
  const langBody = req.body?.language;
  if (langBody && ["pt", "en", "es"].includes(langBody)) {
    return langBody as OliverLanguage;
  }
  return "pt";
}

router.post("/voice-chat", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { message, requestAudio } = req.body;
    const language = getLanguageFromRequest(req);
    
    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Message is required"
      });
    }

    const userId = req.user?.id || "anonymous";
    
    const textResponse = await getOliverResponse(userId, message, language);
    
    let audioBase64: string | null = null;
    
    if (requestAudio && isTTSAvailable()) {
      try {
        const audioBuffer = await synthesizeSpeech(textResponse);
        audioBase64 = audioBuffer.toString("base64");
      } catch (ttsError) {
        console.error("TTS error (non-fatal):", ttsError);
      }
    }

    return res.json({
      success: true,
      response: textResponse,
      audio: audioBase64,
      audioMimeType: audioBase64 ? "audio/mp3" : null
    });
  } catch (error) {
    console.error("Oliver voice-chat error:", error);
    
    if (error instanceof Error && error.message.includes("GEMINI_API_KEY")) {
      return res.status(503).json({
        success: false,
        error: "AI service not configured",
        message: "Please configure the Gemini API key"
      });
    }
    
    return res.status(500).json({
      success: false,
      error: "Failed to process voice chat",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

router.post("/text-chat", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { message } = req.body;
    const language = getLanguageFromRequest(req);
    
    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Message is required"
      });
    }

    const userId = req.user?.id || "anonymous";
    const textResponse = await getOliverResponse(userId, message, language);

    return res.json({
      success: true,
      response: textResponse
    });
  } catch (error) {
    console.error("Oliver text-chat error:", error);
    
    return res.status(500).json({
      success: false,
      error: "Failed to process message"
    });
  }
});

router.post("/clear", requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id || "anonymous";
  clearConversation(userId);
  
  return res.json({
    success: true,
    message: "Conversation cleared"
  });
});

router.get("/status", async (_req: Request, res: Response) => {
  const geminiConfigured = !!process.env.GEMINI_API_KEY;
  const ttsAvailable = isTTSAvailable();
  
  return res.json({
    success: true,
    status: {
      gemini: geminiConfigured,
      tts: ttsAvailable,
      ready: geminiConfigured
    }
  });
});

export default router;
