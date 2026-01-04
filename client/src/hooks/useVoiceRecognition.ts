/**
 * Hook useVoiceRecognition - ULTRA SIMPLES E ROBUSTA
 * Funciona em Chrome, Edge, Safari, Firefox
 */

import { useState, useCallback, useRef, useEffect } from 'react';

type SupportedLanguage = 'pt-BR' | 'en-US' | 'es-ES';

interface UseVoiceRecognitionOptions {
  language?: SupportedLanguage;
  onTranscript?: (transcript: string) => void;
  onInterimTranscript?: (interim: string) => void;
  onError?: (error: string) => void;
  continuous?: boolean;
}

interface UseVoiceRecognitionReturn {
  isListening: boolean;
  isSupported: boolean;
  transcript: string;
  interimTranscript: string;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
  setLanguage: (lang: SupportedLanguage) => void;
  isFinal: boolean;
}

export function useVoiceRecognition(
  options: UseVoiceRecognitionOptions = {}
): UseVoiceRecognitionReturn {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [language, setLanguage] = useState<SupportedLanguage>(options.language || 'pt-BR');
  const [isFinal, setIsFinal] = useState(false);

  const recognitionRef = useRef<any>(null);

  // Inicializar uma única vez
  useEffect(() => {
    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (!SpeechRecognition) {
        setIsSupported(false);
        return;
      }

      setIsSupported(true);
      const recognition = new SpeechRecognition();

      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final += transcript + ' ';
          } else {
            interim += transcript;
          }
        }

        if (final) {
          setTranscript(prev => prev + final);
          setIsFinal(true);
        }
        if (interim) {
          setInterimTranscript(interim);
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech error:', event.error);
        options.onError?.(event.error);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } catch (error) {
      console.error('Speech Recognition init error:', error);
      setIsSupported(false);
    }
  }, [options]);

  const startListening = useCallback(() => {
    if (!recognitionRef.current || !isSupported) return;

    try {
      setTranscript('');
      setInterimTranscript('');
      recognitionRef.current.lang = language;
      recognitionRef.current.start();
    } catch (error) {
      console.error('Start listening error:', error);
    }
  }, [isSupported, language]);

  const stopListening = useCallback(() => {
    if (!recognitionRef.current) return;

    try {
      recognitionRef.current.stop();
      const final = transcript + interimTranscript;
      if (final.trim()) {
        options.onTranscript?.(final.trim());
      }
    } catch (error) {
      console.error('Stop listening error:', error);
    }
  }, [transcript, interimTranscript, options]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setIsFinal(false);
  }, []);

  return {
    isListening,
    isSupported,
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
    setLanguage,
    isFinal,
  };
}
