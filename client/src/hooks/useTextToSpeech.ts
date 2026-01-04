/**
 * Hook useTextToSpeech - Integração com ElevenLabs + Fallback Web Speech API
 * Converte texto em fala humanizada do Oliver
 */

import { useCallback, useRef, useState } from 'react';
import { trpc } from '@/lib/trpc';

export interface TextToSpeechOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  useElevenLabs?: boolean;
}

interface UseTextToSpeechReturn {
  speak: (text: string, options?: TextToSpeechOptions) => Promise<boolean>;
  stop: () => void;
  isSpeaking: () => boolean;
  isLoading: boolean;
}

export function useTextToSpeech(): UseTextToSpeechReturn {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isSpeakingRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateSpeechMutation = trpc.elevenlabs.generateSpeech.useMutation();

  const speak = useCallback(
    async (text: string, options: TextToSpeechOptions = {}): Promise<boolean> => {
      const {
        lang = 'pt-BR',
        rate = 1,
        pitch = 1,
        volume = 1,
        useElevenLabs = true,
      } = options;

      // Cancelar fala anterior se houver
      if (isSpeakingRef.current) {
        window.speechSynthesis.cancel();
      }

      try {
        // Tentar usar ElevenLabs primeiro
        if (useElevenLabs) {
          try {
            setIsLoading(true);
            const langCode = lang.startsWith('pt') ? 'pt' : lang.startsWith('en') ? 'en' : 'es';

            const result = await generateSpeechMutation.mutateAsync({
              text,
              language: langCode as 'pt' | 'en' | 'es',
            });

            if (result.success && result.audioUrl) {
              // Reproduzir áudio do ElevenLabs
              if (!audioRef.current) {
                audioRef.current = new Audio();
                audioRef.current.addEventListener('play', () => {
                  isSpeakingRef.current = true;
                });
                audioRef.current.addEventListener('ended', () => {
                  isSpeakingRef.current = false;
                });
              }

              audioRef.current.src = result.audioUrl;
              await audioRef.current.play();
              setIsLoading(false);
              return true;
            }
          } catch (error) {
            // Continuar com Web Speech API como fallback
          }
        }

        // Fallback: Web Speech API
        if (!('speechSynthesis' in window)) {
          console.error('Speech synthesis not supported');
          setIsLoading(false);
          return false;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.volume = volume;

        // Usar voz masculina profissional se disponível
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find((v) =>
          v.lang.startsWith(lang.split('-')[0]) && v.name.toLowerCase().includes('male')
        ) || voices.find((v) => v.lang.startsWith(lang.split('-')[0]));

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onstart = () => {
          isSpeakingRef.current = true;
        };

        utterance.onend = () => {
          isSpeakingRef.current = false;
        };

        utterance.onerror = (event) => {
          console.error('Speech synthesis error:', event.error);
          isSpeakingRef.current = false;
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
        setIsLoading(false);
        return true;
      } catch (error) {
        console.error('Text-to-speech error:', error);
        setIsLoading(false);
        return false;
      }
    },
    [generateSpeechMutation]
  );

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    isSpeakingRef.current = false;
  }, []);

  const isSpeaking = useCallback(() => isSpeakingRef.current, []);

  return { speak, stop, isSpeaking, isLoading };
}
