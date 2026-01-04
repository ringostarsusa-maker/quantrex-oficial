import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLocation } from 'wouter';
import oliverAvatar from '@/assets/oliver-avatar.png';

interface OliverWidgetProps {
  className?: string;
}

const greetings = [
  "E ai, precisa de ajuda?",
  "Quer ver como fechar mais vendas?",
  "Posso te mostrar onde ta o gargalo",
  "Bora analisar seus numeros?",
  "Tenho insights novos pra voce",
];

function OliverWidget({ className }: OliverWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentGreeting, setCurrentGreeting] = useState(0);
  const [isPulsing, setIsPulsing] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGreeting((prev) => (prev + 1) % greetings.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const pulseInterval = setInterval(() => {
      setIsPulsing(true);
      timeoutId = setTimeout(() => setIsPulsing(false), 2000);
    }, 8000);

    return () => {
      clearInterval(pulseInterval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const handleOpenChat = () => {
    setLocation('/dashboard/oliver');
  };

  return (
    <div className={cn('fixed bottom-6 right-6 z-50', className)}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="mb-4"
          >
            <Card className="w-72 bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 shadow-2xl">
              <CardContent className="p-4">
                <div className="flex items-start gap-3 mb-4">
                  <img 
                    src={oliverAvatar} 
                    alt="Oliver" 
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-green-500/50"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">Oliver</h3>
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <p className="text-xs text-gray-400">Closer Senior</p>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentGreeting}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-sm text-gray-300 mb-4"
                  >
                    {greetings[currentGreeting]}
                  </motion.p>
                </AnimatePresence>

                <Button 
                  onClick={handleOpenChat}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Iniciar Conversa
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'relative w-16 h-16 rounded-full shadow-lg transition-all duration-300',
          'bg-gradient-to-br from-green-500 to-emerald-600',
          'hover:shadow-green-500/25 hover:shadow-xl',
          'focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-gray-900'
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <img 
          src={oliverAvatar} 
          alt="Oliver" 
          className="w-full h-full rounded-full object-cover"
        />
        
        {isPulsing && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-green-400"
              initial={{ opacity: 0.6, scale: 1 }}
              animate={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 1.5, repeat: 1 }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-green-400"
              initial={{ opacity: 0.6, scale: 1 }}
              animate={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 1.5, delay: 0.3, repeat: 1 }}
            />
          </>
        )}

        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-gray-900 flex items-center justify-center">
          <Sparkles className="w-3 h-3 text-white" />
        </span>
      </motion.button>
    </div>
  );
}

export { OliverWidget };
export default OliverWidget;
