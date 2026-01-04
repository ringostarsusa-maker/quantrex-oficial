import { useDemoMode } from '@/contexts/DemoModeContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Beaker, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DemoModeBannerProps {
  variant?: 'floating' | 'inline' | 'minimal';
  className?: string;
}

export function DemoModeBanner({ variant = 'floating', className }: DemoModeBannerProps) {
  const { isDemoMode, disableDemoMode, setShowUpgradePrompt } = useDemoMode();

  if (!isDemoMode) return null;

  const handleUpgrade = () => {
    setShowUpgradePrompt(true);
  };

  if (variant === 'minimal') {
    return (
      <Badge
        variant="outline"
        className={cn(
          "bg-amber-50 text-amber-700 border-amber-300 font-medium",
          className
        )}
      >
        <Beaker className="w-3 h-3 mr-1" />
        MODO DEMO
      </Badge>
    );
  }

  if (variant === 'inline') {
    return (
      <div
        className={cn(
          "flex items-center justify-between px-4 py-2 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200",
          className
        )}
      >
        <div className="flex items-center gap-2">
          <Beaker className="w-4 h-4 text-amber-600" />
          <span className="text-sm font-medium text-amber-800">
            Modo Demo Ativo
          </span>
          <span className="text-xs text-amber-600">
            Todos os dados sao simulados
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleUpgrade}
            className="text-amber-700 hover:text-amber-900 hover:bg-amber-100"
          >
            <Zap className="w-3 h-3 mr-1" />
            Conectar Dados Reais
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={disableDemoMode}
            className="text-amber-600 hover:text-amber-800"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "fixed bottom-4 left-1/2 -translate-x-1/2 z-50",
        "flex items-center gap-3 px-4 py-3 rounded-full shadow-lg",
        "bg-gradient-to-r from-amber-500 to-orange-500 text-white",
        "animate-in fade-in slide-in-from-bottom-4 duration-300",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <Beaker className="w-5 h-5" />
        <span className="font-semibold">MODO DEMO</span>
      </div>
      <div className="w-px h-6 bg-white/30" />
      <span className="text-sm text-white/90">
        Explore sem riscos
      </span>
      <Button
        variant="secondary"
        size="sm"
        onClick={handleUpgrade}
        className="bg-white text-amber-600 hover:bg-amber-50 font-medium"
      >
        Usar Dados Reais
        <ArrowRight className="w-4 h-4 ml-1" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={disableDemoMode}
        className="text-white/80 hover:text-white hover:bg-white/20 h-7 w-7"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}

export function DemoModeIndicator() {
  const { isDemoMode } = useDemoMode();

  if (!isDemoMode) return null;

  return (
    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-amber-100 text-amber-700">
      <Beaker className="w-3.5 h-3.5" />
      <span className="text-xs font-medium">Demo</span>
    </div>
  );
}
