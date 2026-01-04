const TTS_API_URL = "https://texttospeech.googleapis.com/v1/text:synthesize";

interface SynthesizeRequest {
  input: { text: string };
  voice: {
    languageCode: string;
    name: string;
    ssmlGender: string;
  };
  audioConfig: {
    audioEncoding: string;
    speakingRate: number;
    pitch: number;
  };
}

export async function synthesizeSpeech(text: string): Promise<Buffer> {
  const apiKey = process.env.GOOGLE_TTS_API_KEY || process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("Google API key is not configured");
  }

  const request: SynthesizeRequest = {
    input: { text },
    voice: {
      languageCode: "pt-BR",
      name: "pt-BR-Neural2-B",
      ssmlGender: "MALE"
    },
    audioConfig: {
      audioEncoding: "MP3",
      speakingRate: 1.1,
      pitch: -1.0
    }
  };

  const response = await fetch(`${TTS_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("TTS API error:", errorText);
    throw new Error(`Text-to-Speech failed: ${response.status}`);
  }

  const data = await response.json() as { audioContent: string };
  return Buffer.from(data.audioContent, "base64");
}

export function isTTSAvailable(): boolean {
  return !!(process.env.GOOGLE_TTS_API_KEY || process.env.GEMINI_API_KEY);
}
