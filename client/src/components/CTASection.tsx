// Quantrex LLC - CTA Section Component
// Design: Futuristic Dark Premium - Call to action impactante

import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        
        {/* Gradient Orbs */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[oklch(0.865_0.127_192.524/0.15)] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[oklch(0.795_0.145_85.873/0.12)] rounded-full blur-[120px]"
        />
        
        {/* Animated Particles */}
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/3 right-1/3 w-2 h-2 bg-[oklch(0.865_0.127_192.524)] rounded-full blur-sm"
        />
      </div>

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-card border border-[oklch(0.865_0.127_192.524/0.3)]"
          >
            <CheckCircle2 className="w-4 h-4 text-[oklch(0.865_0.127_192.524)]" />
            <span className="text-sm font-medium text-muted-foreground">
              Pronto para transformar seus dados?
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            {t.cta.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-xl md:text-2xl text-muted-foreground font-medium"
          >
            {t.cta.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="/qualify">
              <Button
                size="lg"
                className="btn-premium px-8 py-6 text-base font-semibold w-full sm:w-auto gap-2"
              >
                {t.cta.button}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a href="/qualify">
              <Button
                variant="outline"
                size="lg"
                className="btn-outline-premium px-8 py-6 text-base font-semibold w-full sm:w-auto"
              >
                {t.cta.secondaryButton}
              </Button>
            </a>
          </motion.div>

          {/* Email Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8"
          >
            <a 
              href="mailto:quantrexllc@gmail.com"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)] transition-colors text-lg group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-medium">quantrexllc@gmail.com</span>
            </a>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[oklch(0.865_0.127_192.524)]" />
              <span>Resposta em 24 horas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[oklch(0.795_0.145_85.873)]" />
              <span>Demonstração gratuita</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[oklch(0.865_0.127_192.524)]" />
              <span>Sem compromisso</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
