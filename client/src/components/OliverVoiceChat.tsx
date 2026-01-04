import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, MicOff, Volume2, VolumeX, Phone, PhoneOff, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import oliverAvatar from "@/assets/oliver-avatar.png";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

declare global {
  interface Window {
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

export default function OliverVoiceChat() {
  const { language } = useLanguage();
  const [isConnected, setIsConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentTranscript, setCurrentTranscript] = useState("");
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [textInput, setTextInput] = useState("");
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initSpeechRecognition = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setError("Seu navegador nao suporta reconhecimento de voz");
      return null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "pt-BR";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setCurrentTranscript("");
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      setCurrentTranscript(transcript);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      if (event.error === "no-speech") {
        setError("Nao detectei nenhuma fala. Tente novamente.");
      }
    };

    return recognition;
  }, []);

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch("/api/oliver/voice-chat", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "X-User-Language": language
        },
        credentials: "include",
        body: JSON.stringify({
          message,
          requestAudio: audioEnabled,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erro ao processar mensagem");
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);

      if (data.audio && audioEnabled) {
        playAudio(data.audio, data.audioMimeType);
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setError(err instanceof Error ? err.message : "Erro de conexao");
    } finally {
      setIsProcessing(false);
    }
  };

  const playAudio = (base64Audio: string, mimeType: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(`data:${mimeType};base64,${base64Audio}`);
    audioRef.current = audio;

    audio.onplay = () => setIsSpeaking(true);
    audio.onended = () => setIsSpeaking(false);
    audio.onerror = () => setIsSpeaking(false);

    audio.play().catch((err) => {
      console.error("Audio playback error:", err);
      setIsSpeaking(false);
    });
  };

  const startListening = () => {
    if (!recognitionRef.current) {
      recognitionRef.current = initSpeechRecognition();
    }

    if (recognitionRef.current) {
      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (currentTranscript.trim()) {
          sendMessage(currentTranscript);
          setCurrentTranscript("");
        }
      };
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleConnect = () => {
    setIsConnected(true);
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: "E ai, tudo certo? Aqui e o Oliver. Me conta o que ta rolando ai no seu negocio que eu te ajudo a achar onde ta o gargalo.",
        timestamp: new Date(),
      },
    ]);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setMessages([]);
    setCurrentTranscript("");
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim() && !isProcessing) {
      sendMessage(textInput);
      setTextInput("");
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsSpeaking(false);
    }
  };

  if (!isConnected) {
    return (
      <Card className="w-full max-w-2xl mx-auto bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700">
        <CardContent className="p-8 text-center">
          <img 
            src={oliverAvatar} 
            alt="Oliver" 
            className="w-24 h-24 mx-auto mb-6 rounded-full object-cover shadow-lg ring-4 ring-green-500/30"
          />
          <h2 className="text-2xl font-bold text-white mb-2">Oliver</h2>
          <p className="text-gray-400 mb-6">
            Closer senior da Quantrex. Fale por voz ou texto sobre seus desafios.
          </p>
          <Button
            onClick={handleConnect}
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-full"
          >
            <Phone className="mr-2 h-5 w-5" />
            Iniciar Conversa
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 flex flex-col h-[600px]">
      <CardHeader className="border-b border-gray-700 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={oliverAvatar} 
              alt="Oliver" 
              className={cn(
                "w-12 h-12 rounded-full object-cover transition-all ring-2",
                isSpeaking 
                  ? "ring-green-400 animate-pulse shadow-lg shadow-green-500/50" 
                  : "ring-green-500/30"
              )}
            />
            <div>
              <CardTitle className="text-white">Oliver</CardTitle>
              <p className="text-sm text-gray-400">
                {isProcessing ? "Pensando..." : isSpeaking ? "Falando..." : "Online"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAudioEnabled(!audioEnabled)}
              className="text-gray-400 hover:text-white"
            >
              {audioEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </Button>
            {isSpeaking && (
              <Button
                variant="ghost"
                size="icon"
                onClick={stopAudio}
                className="text-gray-400 hover:text-white"
              >
                <VolumeX className="h-5 w-5" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDisconnect}
              className="text-red-400 hover:text-red-300"
            >
              <PhoneOff className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex gap-3",
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            )}
          >
            {msg.role === "assistant" && (
              <img 
                src={oliverAvatar} 
                alt="Oliver" 
                className="w-8 h-8 rounded-full object-cover ring-1 ring-green-500/30 shrink-0"
              />
            )}
            <div
              className={cn(
                "max-w-[75%] p-3 rounded-2xl",
                msg.role === "user"
                  ? "bg-green-600 text-white rounded-br-sm"
                  : "bg-gray-700 text-gray-100 rounded-bl-sm"
              )}
            >
              <p className="text-sm leading-relaxed">{msg.content}</p>
              <span className="text-xs opacity-60 mt-1 block">
                {msg.timestamp.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        ))}

        {currentTranscript && (
          <div className="max-w-[85%] ml-auto p-3 rounded-2xl bg-green-600/50 text-white rounded-br-sm border-2 border-dashed border-green-400">
            <p className="text-sm italic">{currentTranscript}</p>
          </div>
        )}

        {isProcessing && (
          <div className="flex items-center gap-3">
            <img 
              src={oliverAvatar} 
              alt="Oliver" 
              className="w-8 h-8 rounded-full object-cover ring-1 ring-green-500/30 animate-pulse"
            />
            <div className="bg-gray-700 rounded-2xl rounded-bl-sm px-4 py-2">
              <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
            </div>
          </div>
        )}

        {error && (
          <div className="text-center p-3 bg-red-900/30 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />
      </CardContent>

      <div className="border-t border-gray-700 p-4">
        <form onSubmit={handleTextSubmit} className="flex items-center gap-3">
          <Button
            type="button"
            onMouseDown={startListening}
            onMouseUp={stopListening}
            onTouchStart={startListening}
            onTouchEnd={stopListening}
            disabled={isProcessing}
            className={cn(
              "h-12 w-12 rounded-full transition-all",
              isListening
                ? "bg-red-500 hover:bg-red-600 scale-110"
                : "bg-gray-700 hover:bg-gray-600"
            )}
          >
            {isListening ? (
              <MicOff className="h-5 w-5 text-white" />
            ) : (
              <Mic className="h-5 w-5 text-white" />
            )}
          </Button>

          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Ou digite sua mensagem..."
            disabled={isProcessing}
            className="flex-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <Button
            type="submit"
            disabled={!textInput.trim() || isProcessing}
            className="h-12 w-12 rounded-full bg-green-600 hover:bg-green-700"
          >
            {isProcessing ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </Button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-3">
          {isListening 
            ? "Solte para enviar a mensagem" 
            : "Segure o microfone para falar ou digite abaixo"}
        </p>
      </div>
    </Card>
  );
}
