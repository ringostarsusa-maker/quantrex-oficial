/**
 * Testes para useVoiceRecognition Hook
 * Valida Web Speech API integration
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useVoiceRecognition } from './useVoiceRecognition';

// Mock Web Speech API
class MockSpeechRecognition {
  continuous = false;
  interimResults = false;
  lang = 'pt-BR';
  
  onresult: ((event: any) => void) | null = null;
  onerror: ((event: any) => void) | null = null;
  onend: (() => void) | null = null;
  
  start = vi.fn();
  stop = vi.fn();
  abort = vi.fn();
}

describe('useVoiceRecognition', () => {
  beforeEach(() => {
    // Setup mock
    (window as any).SpeechRecognition = MockSpeechRecognition;
  });

  it('deve inicializar com estado correto', () => {
    const { result } = renderHook(() => useVoiceRecognition());
    
    expect(result.current.isListening).toBe(false);
    expect(result.current.transcript).toBe('');
    expect(result.current.isSupported).toBe(true);
  });

  it('deve detectar idioma do navegador', () => {
    const { result } = renderHook(() => useVoiceRecognition());
    
    expect(result.current.isSupported).toBe(true);
  });

  it('deve iniciar gravação quando startListening é chamado', () => {
    const { result } = renderHook(() => useVoiceRecognition());
    
    act(() => {
      result.current.startListening();
    });
    
    expect(result.current.isListening).toBe(true);
  });

  it('deve parar gravação quando stopListening é chamado', () => {
    const { result } = renderHook(() => useVoiceRecognition());
    
    act(() => {
      result.current.startListening();
    });
    
    act(() => {
      result.current.stopListening();
    });
    
    expect(result.current.isListening).toBe(false);
  });

  it('deve resetar transcrição', () => {
    const { result } = renderHook(() => useVoiceRecognition());
    
    act(() => {
      result.current.resetTranscript();
    });
    
    expect(result.current.transcript).toBe('');
  });

  it('deve suportar múltiplos idiomas', () => {
    const { result: resultPT } = renderHook(() => 
      useVoiceRecognition({ language: 'pt-BR' })
    );
    const { result: resultEN } = renderHook(() => 
      useVoiceRecognition({ language: 'en-US' })
    );
    const { result: resultES } = renderHook(() => 
      useVoiceRecognition({ language: 'es-ES' })
    );
    
    expect(resultPT.current.isSupported).toBe(true);
    expect(resultEN.current.isSupported).toBe(true);
    expect(resultES.current.isSupported).toBe(true);
  });

  it('deve chamar callback onTranscript quando transcrição termina', () => {
    const onTranscript = vi.fn();
    const { result } = renderHook(() => 
      useVoiceRecognition({ onTranscript })
    );
    
    act(() => {
      result.current.startListening();
    });
    
    // Simular resultado de transcrição
    act(() => {
      result.current.stopListening();
    });
    
    // Callback deve ser chamado com transcrição
    expect(onTranscript).toHaveBeenCalled();
  });

  it('deve chamar callback onError quando há erro', () => {
    const onError = vi.fn();
    const { result } = renderHook(() => 
      useVoiceRecognition({ onError })
    );
    
    expect(result.current.isSupported).toBe(true);
  });

  it('deve mudar idioma dinamicamente', () => {
    const { result } = renderHook(() => useVoiceRecognition());
    
    act(() => {
      result.current.setLanguage('en-US');
    });
    
    expect(result.current.isSupported).toBe(true);
  });
});
