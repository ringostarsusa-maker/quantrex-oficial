/**
 * ElevenLabs Service - Text-to-Speech para voz humanizada do Oliver
 * Integração com ElevenLabs API para gerar áudio das respostas
 */

import { ElevenLabsClient } from 'elevenlabs';

const apiKey = process.env.ELEVENLABS_API_KEY || '';

if (!apiKey) {
}

const client = new ElevenLabsClient({
  apiKey,
});

// Voice IDs do ElevenLabs (Oliver - voz masculina profissional)
const VOICE_IDS = {
  pt: 'pNInY6obpgDQGcFmaJgB', // Portuguese voice
  en: 'EXAVITQu4vr4xnSDxMaL', // English voice
  es: 'VR6AewLHbXG4fmaJgB', // Spanish voice
};

export interface TextToSpeechOptions {
  text: string;
  language: 'pt' | 'en' | 'es';
  voiceId?: string;
  stability?: number;
  similarityBoost?: number;
}

export interface TextToSpeechResponse {
  success: boolean;
  audioUrl?: string;
  audioData?: Buffer;
  error?: string;
}

/**
 * Gerar áudio a partir de texto usando ElevenLabs
 */
export async function generateSpeech(
  options: TextToSpeechOptions
): Promise<TextToSpeechResponse> {
  try {
    if (!apiKey) {
      return {
        success: false,
        error: 'ElevenLabs API key not configured',
      };
    }

    const voiceId = options.voiceId || VOICE_IDS[options.language] || VOICE_IDS.en;

    // Gerar áudio usando ElevenLabs
    const audioStream = await client.generate({
      voice: voiceId,
      text: options.text,
      model_id: 'eleven_monolingual_v1',
      voice_settings: {
        stability: options.stability || 0.5,
        similarity_boost: options.similarityBoost || 0.75,
      },
    } as any);

    // Converter stream para buffer
    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }
    const audioBuffer = Buffer.concat(chunks);

    // Converter para base64 para enviar como URL
    const audioBase64 = audioBuffer.toString('base64');
    const audioUrl = `data:audio/mpeg;base64,${audioBase64}`;

    return {
      success: true,
      audioUrl,
      audioData: audioBuffer,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('ElevenLabs error:', errorMessage);
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Obter lista de vozes disponíveis
 */
export async function getAvailableVoices() {
  try {
    if (!apiKey) {
      return {
        success: false,
        error: 'ElevenLabs API key not configured',
      };
    }

    // Retornar vozes pré-configuradas
    return {
      success: true,
      voices: [
        { id: VOICE_IDS.pt, name: 'Oliver (Português)', language: 'pt' },
        { id: VOICE_IDS.en, name: 'Oliver (English)', language: 'en' },
        { id: VOICE_IDS.es, name: 'Oliver (Español)', language: 'es' },
      ],
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error fetching voices:', errorMessage);
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Testar conexão com ElevenLabs
 */
export async function testElevenLabsConnection(): Promise<boolean> {
  try {
    if (!apiKey) {
      return false;
    }

    // Tentar gerar um áudio de teste curto
    const result = await generateSpeech({
      text: 'Olá, sou o Oliver da Quantrex.',
      language: 'pt',
    });

    return result.success;
  } catch (error) {
    console.error('ElevenLabs connection test failed:', error);
    return false;
  }
}
