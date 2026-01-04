// Quantrex LLC - FAQ Section Component
// Design: Futuristic Dark Premium - Perguntas frequentes com acordeão

import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export function FAQSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como a Quantrex integra meus dados de diferentes fontes?',
      answer: 'A Quantrex conecta-se nativamente a Google Analytics, Meta Ads, Google Ads, HubSpot, Salesforce e mais de 50 outras plataformas. Basta autorizar a conexão uma vez e seus dados sincronizam automaticamente em tempo real.'
    },
    {
      question: 'Quanto tempo leva para começar a ver resultados?',
      answer: 'Você vê insights acionáveis em até 24 horas após conectar suas primeiras fontes de dados. Nosso sistema inteligente começa a analisar padrões imediatamente e gera recomendações personalizadas.'
    },
    {
      question: 'A Quantrex pode prever meus resultados de vendas?',
      answer: 'Sim! Usando automação inteligente avançada, a Quantrex analisa históricos de dados e tendências de mercado para prever conversões, receita e CAC com 94% de precisão.'
    },
    {
      question: 'Como funciona a segurança dos meus dados?',
      answer: 'Todos os dados são criptografados em trânsito e em repouso. Usamos autenticação OAuth 2.0 e nunca armazenamos credenciais. Você mantém controle total sobre quais dados compartilhar.'
    },
    {
      question: 'Posso exportar meus dados e relatórios?',
      answer: 'Absolutamente! Exporte dashboards como PNG, dados como CSV ou relatórios completos como PDF. Você pode agendar exportações automáticas para sua equipe.'
    },
    {
      question: 'Qual é o custo da Quantrex?',
      answer: 'Oferecemos planos flexíveis começando com uma avaliação gratuita. Agende uma demonstração para conhecer as opções que melhor se adequam ao seu negócio.'
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[oklch(0.795_0.145_85.873/0.08)] rounded-full blur-[100px] -translate-y-1/2" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass-card border border-[oklch(0.865_0.127_192.524/0.3)]"
          >
            <HelpCircle className="w-4 h-4 text-[oklch(0.865_0.127_192.524)]" />
            <span className="text-sm font-medium text-muted-foreground">Dúvidas Frequentes</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            Perguntas que <span className="gradient-text-cyan-gold">você pode ter</span>
          </motion.h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full glass-card rounded-xl p-6 border border-[oklch(1_0_0/0.1)] hover:border-[oklch(0.865_0.127_192.524/0.3)] transition-all duration-300 hover:neon-border-cyan text-left group"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-[oklch(0.865_0.127_192.524)] transition-colors duration-300 flex-1">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 mt-1"
                  >
                    <ChevronDown className="w-5 h-5 text-[oklch(0.865_0.127_192.524)]" />
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-[oklch(1_0_0/0.02)] border-t border-[oklch(0.865_0.127_192.524/0.2)] mt-2 rounded-b-xl">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Não encontrou sua resposta?
          </p>
          <a
            href="mailto:quantrexllc@gmail.com?subject=Dúvida sobre Quantrex"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card border border-[oklch(0.865_0.127_192.524/0.3)] text-[oklch(0.865_0.127_192.524)] hover:border-[oklch(0.865_0.127_192.524/0.6)] hover:bg-[oklch(0.865_0.127_192.524/0.1)] transition-all duration-300 font-medium"
          >
            Entre em contato conosco
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
