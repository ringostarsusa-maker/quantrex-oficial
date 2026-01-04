import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useDemoMode } from '@/contexts/DemoModeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Beaker, Shield, Zap, Clock, Play, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SandboxBanner() {
  const { enableDemoMode } = useDemoMode();
  const { t } = useLanguage();
  const [, setLocation] = useLocation();
  const [counter, setCounter] = useState(1247);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter(prev => prev + Math.floor(Math.random() * 3));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleEnterSandbox = () => {
    enableDemoMode();
    setLocation('/dashboard/demo');
  };

  const sandbox = t.sandbox;

  return (
    <section className="relative overflow-hidden bg-[oklch(0.08_0.005_285.823)] border-b border-[oklch(1_0_0/0.08)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.865_0.127_192.524/0.08)] via-transparent to-[oklch(0.795_0.145_85.873/0.05)]" />
      
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 bg-[oklch(0.865_0.127_192.524/0.15)] backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-[oklch(0.865_0.127_192.524/0.3)]">
              <Beaker className="w-4 h-4 text-[oklch(0.865_0.127_192.524)]" />
              <span className="text-[oklch(0.865_0.127_192.524)] font-semibold text-sm uppercase tracking-wide">{sandbox.badge}</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
              {sandbox.title}
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl">
              {sandbox.subtitle}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-10 w-full max-w-4xl">
              <div className="bg-[oklch(0.12_0.008_285.823/0.8)] backdrop-blur-sm rounded-2xl p-6 text-left border border-[oklch(1_0_0/0.1)]">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[oklch(0.865_0.127_192.524)]" />
                  {sandbox.whenYouEnter}
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.865_0.127_192.524/0.2)] flex items-center justify-center mt-0.5 shrink-0">
                      <Zap className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: sandbox.feature1.replace(/Oliver \(nossa IA\)|Oliver \(our AI\)|Oliver \(nuestra IA\)/g, '<strong class="text-foreground">$&</strong>') }} />
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.865_0.127_192.524/0.2)] flex items-center justify-center mt-0.5 shrink-0">
                      <Play className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: sandbox.feature2.replace(/tudo simulado|all simulated|todo simulado/g, '<strong class="text-foreground">$&</strong>') }} />
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.865_0.127_192.524/0.2)] flex items-center justify-center mt-0.5 shrink-0">
                      <Clock className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: sandbox.feature3.replace(/7 dias de operacao|7 days of operation|7 dias de operacion/g, '<strong class="text-foreground">$&</strong>') }} />
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.865_0.127_192.524/0.2)] flex items-center justify-center mt-0.5 shrink-0">
                      <Shield className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: sandbox.feature4.replace(/dados 100% ficticios|100% fictional data|datos 100% ficticios/g, '<strong class="text-foreground">$&</strong>') }} />
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-[oklch(0.865_0.127_192.524/0.2)] flex items-center justify-center mt-0.5 shrink-0">
                      <TrendingUp className="w-3 h-3 text-[oklch(0.865_0.127_192.524)]" />
                    </div>
                    <span dangerouslySetInnerHTML={{ __html: sandbox.feature5.replace(/SUA empresa|YOUR company|TU empresa/g, '<strong class="text-foreground">$&</strong>') }} />
                  </li>
                </ul>
              </div>

              <div className="bg-[oklch(0.795_0.145_85.873/0.15)] backdrop-blur-sm rounded-2xl p-6 text-left border border-[oklch(0.795_0.145_85.873/0.3)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[oklch(0.795_0.145_85.873/0.2)] rounded-full flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-[oklch(0.795_0.145_85.873)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[oklch(0.795_0.145_85.873)]">{sandbox.importantTitle}</h3>
                </div>
                <p className="text-foreground text-base leading-relaxed mb-4">
                  <strong>{sandbox.importantText}</strong>
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {sandbox.importantDescription}
                </p>
              </div>
            </div>

            <Button 
              onClick={handleEnterSandbox}
              size="lg"
              className="btn-premium px-8 py-6 text-lg font-semibold gap-2 group"
            >
              <Beaker className="w-5 h-5" />
              {sandbox.button}
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>

            <p className="mt-4 text-sm text-muted-foreground">
              {counter.toLocaleString()} {sandbox.companiesCounter}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
