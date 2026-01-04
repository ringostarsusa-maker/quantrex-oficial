/**
 * Onboarding Modal - Guia interativo para novo usuário
 * Mostra ao primeiro login com 3 passos principais
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Target,
  TrendingUp,
  ArrowRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

const steps = [
  {
    id: 1,
    title: 'Bem-vindo à Quantrex! 🚀',
    description: 'Vamos te mostrar como qualificar leads com IA em 3 passos simples.',
    icon: CheckCircle2,
    color: 'text-cyan-500',
    action: 'Começar',
  },
  {
    id: 2,
    title: 'Converse com Oliver',
    description: 'Nosso assistente IA qualifica leads automaticamente através de conversas naturais.',
    icon: MessageCircle,
    color: 'text-cyan-500',
    action: 'Próximo',
  },
  {
    id: 3,
    title: 'Veja seus Resultados',
    description: 'Acompanhe métricas em tempo real: leads qualificados, conversões e ROI.',
    icon: TrendingUp,
    color: 'text-green-500',
    action: 'Próximo',
  },
  {
    id: 4,
    title: 'Pronto para começar!',
    description: 'Você está 100% preparado para revolucionar sua qualificação de leads.',
    icon: CheckCircle2,
    color: 'text-green-500',
    action: 'Ir para Dashboard',
  },
];

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [, setLocation] = useLocation();
  const step = steps[currentStep];
  const Icon = step.icon;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Último passo - fechar e ir para dashboard
      localStorage.setItem('onboarding-completed', 'true');
      onClose();
      setLocation('/dashboard/welcome');
    }
  };

  const handleSkip = () => {
    localStorage.setItem('onboarding-completed', 'true');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-background border border-border rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors z-10"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Content */}
            <div className="p-8 sm:p-10">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex gap-2">
                  {steps.map((_, idx) => (
                    <motion.div
                      key={idx}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        idx <= currentStep ? 'bg-cyan-500' : 'bg-muted'
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: idx * 0.1 }}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Passo {currentStep + 1} de {steps.length}
                </p>
              </div>

              {/* Icon */}
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`w-16 h-16 rounded-full bg-${step.color.split('-')[1]}-500/10 flex items-center justify-center mb-6 mx-auto`}
              >
                <Icon className={`w-8 h-8 ${step.color}`} />
              </motion.div>

              {/* Title & Description */}
              <motion.div
                key={`title-${currentStep}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center mb-8"
              >
                <h2 className="text-2xl font-bold text-foreground mb-3">
                  {step.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>

              {/* Features List (for steps 2-3) */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 mb-8 bg-muted/50 rounded-lg p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">Conversas naturais em português</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">Qualificação automática de leads</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">Sem configuração necessária</span>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 mb-8 bg-muted/50 rounded-lg p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">Dashboard em tempo real</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">Economia de tempo e dinheiro</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-sm text-foreground">Relatórios exportáveis</span>
                  </div>
                </motion.div>
              )}

              {/* Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleSkip}
                  className="flex-1"
                >
                  {currentStep === steps.length - 1 ? 'Pular' : 'Pular Tudo'}
                </Button>
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold"
                >
                  {step.action}
                  {currentStep < steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 ml-2" />
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
