// Quantrex LLC - Hero Section Component
// Design: Futuristic Dark Premium - Hero impactante com glassmorphism e neon

import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { CheckCircle2, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function HeroSection() {
  const { t } = useLanguage();
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % t.hero.rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [t.hero.rotatingTexts.length]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        {/* Cyan Glow - Top Right */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[oklch(0.865_0.127_192.524/0.15)] rounded-full blur-[120px] transform translate-x-1/3 -translate-y-1/4" />
        
        {/* Gold Glow - Bottom Left */}
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[oklch(0.795_0.145_85.873/0.1)] rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/4" />
        
        {/* Center Radial */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] radial-gradient-cyan" />
        
        {/* Animated Particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[oklch(0.865_0.127_192.524)] rounded-full animate-pulse-glow" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[oklch(0.795_0.145_85.873)] rounded-full animate-pulse-glow delay-300" />
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-[oklch(0.865_0.127_192.524)] rounded-full animate-pulse-glow delay-500" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Removed: Non-functional badge - Chat is now in header and bottom-right */}

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]"
          >
            {t.hero.title}
            <br />
            <span className="relative inline-block mt-2">
              <span className="gradient-text-cyan-gold">{t.hero.titleHighlight}</span>
              <motion.svg
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M2 10C50 4 150 2 298 10"
                  stroke="url(#gradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="oklch(0.865 0.127 192.524)" />
                    <stop offset="100%" stopColor="oklch(0.795 0.145 85.873)" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            {t.hero.subtitle}{' '}
            <span className="px-2 py-1 rounded-lg bg-[oklch(0.795_0.145_85.873/0.15)] border border-[oklch(0.795_0.145_85.873/0.3)] font-medium text-[oklch(0.879_0.121_95.277)]">
              {t.hero.subtitleHighlight}
            </span>{' '}
            {t.hero.subtitleEnd}
          </motion.p>

          {/* Assistant Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-4 text-base md:text-lg text-muted-foreground/80 max-w-xl mx-auto"
          >
            {t.hero.assistantSubtitle || 'Um assistente inteligente que processa milhões de dados em tempo real — '}
            <span className="text-[oklch(0.865_0.127_192.524)]">{t.hero.assistantSubtitleHighlight || ' enquanto você foca no que importa'}</span>.
          </motion.p>

          {/* Rotating Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 h-14"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={currentTextIndex}
                initial={{ opacity: 0, y: 10, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
                transition={{ duration: 0.4 }}
                className="text-xl md:text-2xl font-semibold text-[oklch(0.865_0.127_192.524)] neon-cyan"
              >
                {t.hero.rotatingTexts[currentTextIndex]}
              </motion.p>
            </AnimatePresence>
            
            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-4">
              {t.hero.rotatingTexts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTextIndex(index)}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === currentTextIndex
                      ? 'bg-gradient-to-r from-[oklch(0.865_0.127_192.524)] to-[oklch(0.795_0.145_85.873)] w-8 neon-border-cyan'
                      : 'bg-muted w-2 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to question ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              asChild
              className="btn-premium px-8 py-6 text-base font-semibold w-full sm:w-auto gap-2"
            >
              <a href="/qualify">
                <CheckCircle2 className="w-5 h-5" />
                {t.hero.cta}
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="btn-outline-premium px-8 py-6 text-base font-semibold w-full sm:w-auto gap-2"
            >
              <a href="/qualify">
                <BarChart3 className="w-5 h-5" />
                {t.hero.secondaryCta}
              </a>
            </Button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12"
          >
            {[
              { value: '500+', label: 'Empresas' },
              { value: '15+', label: 'Países' },
              { value: '3.2x', label: 'ROI Médio' },
              { value: '94%', label: 'Satisfação' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-2xl md:text-3xl font-bold gradient-text-cyan-gold">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
