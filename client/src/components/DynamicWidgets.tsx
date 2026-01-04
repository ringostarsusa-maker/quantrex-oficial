/**
 * DynamicWidgets Component - Powered by Claude
 * ✅ Analisa sentimento em tempo real com Claude
 * ✅ Adapta tamanho conforme sentimento
 * ✅ Busca vídeos dinâmicos que mudam a cada 30s
 * ✅ Desaparece imediatamente ao clicar
 * ✅ Máximo 2 segundos visível
 */

import { useState, useEffect } from 'react';
import { X, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';

interface DynamicWidgetsProps {
  messages: Array<{ content: string; role: string }>;
}

export function DynamicWidgets({ messages }: DynamicWidgetsProps) {
  const [visibleWidget, setVisibleWidget] = useState(false);
  const [hasShownWidget, setHasShownWidget] = useState(false);
  const [pageTimeSeconds, setPageTimeSeconds] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [lastMessageCount, setLastMessageCount] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [sentiment, setSentiment] = useState<'hesitant' | 'confused' | 'excited' | 'objecting' | 'interested' | 'neutral'>('neutral');
  const [confidence, setConfidence] = useState(0);
  const [videos, setVideos] = useState<any[]>([]);
  const [, setLocation] = useLocation();

  // Analisar sentimento com Claude
  const analyzeMutation = trpc.sentiment.analyze.useMutation({
    onSuccess: (data) => {
      setSentiment(data.sentiment);
      setConfidence(data.confidence);
    },
  });

  // Buscar vídeos
  const findVideosMutation = trpc.sentiment.findVideos.useMutation({
    onSuccess: (data) => {
      setVideos(data);
    },
  });

  // Detectar mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Rastrear scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Contar tempo
  useEffect(() => {
    const timer = setInterval(() => {
      setPageTimeSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Analisar sentimento quando mensagens mudam
  useEffect(() => {
    if (messages.length > lastMessageCount) {
      setLastMessageCount(messages.length);
      setHasShownWidget(false);

      if (messages.length > 0) {
        analyzeMutation.mutate({ messages });
      }
    }
  }, [messages.length]);

  // Buscar vídeos quando sentimento muda
  useEffect(() => {
    if (sentiment !== 'neutral' && messages.length > 0) {
      findVideosMutation.mutate({
        sentiment,
        topic: 'Automação de Leads',
        conversationContext: messages.slice(-3).map(m => m.content).join(' '),
      });
    }
  }, [sentiment]);

  // Trocar vídeo a cada 30s
  useEffect(() => {
    if (!visibleWidget || videos.length === 0) return;

    const timer = setInterval(() => {
      setCurrentVideoIndex(prev => (prev + 1) % videos.length);
    }, 30000);

    return () => clearInterval(timer);
  }, [visibleWidget, videos.length]);

  // Mostrar widget quando condições são atendidas
  useEffect(() => {
    const hasRelevantContext = messages.length > 2;
    const isReallyEngaged = scrollPosition > 300 || pageTimeSeconds > 15;
    const hasHighConfidence = confidence > 50;
    const hasVideos = videos.length > 0;

    const shouldShow = 
      hasHighConfidence &&
      !hasShownWidget &&
      pageTimeSeconds >= 10 &&
      hasRelevantContext &&
      isReallyEngaged &&
      hasVideos;

    if (shouldShow) {
      setHasShownWidget(true);
      setVisibleWidget(true);

      const hideTimer = setTimeout(() => {
        setVisibleWidget(false);
      }, 2000);

      return () => clearTimeout(hideTimer);
    }
  }, [confidence, hasShownWidget, pageTimeSeconds, scrollPosition, messages.length, videos.length]);

  const handleClose = () => {
    setVisibleWidget(false);
  };

  const handleClick = () => {
    setVisibleWidget(false);
    setTimeout(() => {
      setLocation(`/qualify?sentiment=${sentiment}`);
    }, 100);
  };

  // Calcular tamanho
  const sizeMap: Record<string, { mobile: string; desktop: string }> = {
    hesitant: { mobile: 'w-2 h-2', desktop: 'w-12 h-12' },
    confused: { mobile: 'w-2.5 h-2.5', desktop: 'w-14 h-14' },
    interested: { mobile: 'w-3 h-3', desktop: 'w-16 h-16' },
    excited: { mobile: 'w-4 h-4', desktop: 'w-20 h-20' },
    objecting: { mobile: 'w-2.5 h-2.5', desktop: 'w-14 h-14' },
    neutral: { mobile: 'w-3 h-3', desktop: 'w-14 h-14' },
  };

  const sizeClasses = sizeMap[sentiment] || sizeMap.neutral;
  const currentVideo = videos[currentVideoIndex];

  // ✅ POSICIONAMENTO CORRETO: Canto inferior direito, NUNCA no header
  const containerClasses = 'fixed bottom-8 right-4 z-40 pointer-events-auto';

  return (
    <AnimatePresence>
      {visibleWidget && currentVideo && (
        <motion.div
          key={`widget-${currentVideo.youtubeId}`}
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className={containerClasses}
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full blur-lg opacity-50" />

            <motion.button
              onClick={handleClick}
              whileHover={!isMobile ? { scale: 1.15 } : {}}
              whileTap={{ scale: 0.95 }}
              className={`relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full shadow-lg border border-cyan-400/30 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                isMobile ? sizeClasses.mobile : sizeClasses.desktop
              }`}
              title={`Vídeo: ${currentVideo.title}`}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex items-center justify-center"
              >
                <Play 
                  size={isMobile ? 6 : 24}
                  className="text-white fill-white"
                  strokeWidth={3}
                />
              </motion.div>
            </motion.button>

            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute bottom-full right-0 mb-3 bg-slate-900 border border-cyan-500/30 rounded-lg overflow-hidden shadow-xl backdrop-blur-sm w-64"
              >
                <div className="absolute bottom-0 right-4 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-slate-900" />

                <div className="relative bg-black h-32 flex items-center justify-center overflow-hidden">
                  <img 
                    src={`https://img.youtube.com/vi/${currentVideo.youtubeId}/maxresdefault.jpg`}
                    alt={currentVideo.title}
                    className="w-full h-full object-cover opacity-70"
                  />
                  <Play className="absolute text-white fill-white w-8 h-8" />
                </div>

                <div className="p-3 space-y-2">
                  <h3 className="text-sm font-semibold text-white line-clamp-2">{currentVideo.title}</h3>
                  <p className="text-xs text-slate-300">
                    {currentVideo.topic} • Relevância: {currentVideo.relevance}%
                  </p>

                  <div className="text-xs text-cyan-400">
                    Baseado em seu sentimento: <strong>{sentiment}</strong>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleClick}
                      className="flex-1 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-medium rounded transition-colors"
                    >
                      Assistir & Qualificar
                    </button>
                    <button
                      onClick={handleClose}
                      className="px-2 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {videos.length > 1 && (
                    <div className="text-xs text-slate-400 text-center">
                      Vídeo {currentVideoIndex + 1} de {videos.length} (muda a cada 30s)
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {isMobile && (
              <motion.button
                onClick={handleClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-2 -right-2 w-4 h-4 bg-slate-900 rounded-full flex items-center justify-center text-white hover:bg-slate-800 transition-colors"
              >
                <X size={12} />
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
