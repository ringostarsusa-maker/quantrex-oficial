// Quantrex LLC - SaaS Section Component
// Design: Futuristic Dark Premium - Plataformas vivas, agentes e automação

import { motion } from 'framer-motion';
import { MessageSquare, Workflow, BarChart3, Bot, Clock, Lightbulb, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: MessageSquare,
    title: 'Agentes 24/7',
    description: 'Vendedor, cobrador, atendente — sistemas inteligentes que trabalham enquanto você dorme. Respondem clientes, fazem follow-up, negociam e fecham vendas automaticamente',
    color: 'cyan',
  },
  {
    icon: CheckCircle2,
    title: 'Integração Total',
    description: 'Conecta HubSpot, Gmail, Google Calendar, Mailchimp, Typeform, Stripe e mais. Seus dados fluem automaticamente, sem digitação manual, sem erros.',
    color: 'gold',
  },
  {
    icon: Workflow,
    title: 'Automação de Processos',
    description: 'Cobrança automática, follow-up inteligente, preenchimento de formulários, disparo de e-mails, atualização de CRM — tudo rodando 24/7 sem você.',
    color: 'cyan',
  },
  {
    icon: BarChart3,
    title: 'Dashboard Vivo',
    description: 'Veja tudo em tempo real: vendas, cobranças, leads, tarefas, erros. Identifique gargalos antes deles virarem problemas.',
    color: 'gold',
  },
];

const educationItems = [
  {
    icon: Bot,
    title: 'O que é um Agente?',
    description: 'Um sistema inteligente que pensa. Ele não só segue instruções — aprende com cada interação e se adapta ao seu negócio. Tipo ter um funcionário perfeito que nunca erra, nunca cansa e nunca pede férias',
  },
  {
    icon: Lightbulb,
    title: 'O que é Automação?',
    description: 'Tarefas repetitivas que você faz todo dia agora são feitas por máquinas. Cobrança, e-mail, agendamento, relatório — a máquina faz em segundos o que você levaria horas.',
  },
  {
    icon: CheckCircle2,
    title: 'O que é Automação Inteligente?',
    description: 'Um sistema que aprende. Quanto mais dados, mais inteligente fica. No seu caso: quanto mais vendas, mais o sistema aprende a vender melhor',
  },
  {
    icon: TrendingUp,
    title: 'O que é SaaS?',
    description: 'Software que roda na nuvem. Você não instala nada, não paga por servidor — só usa. Tipo Netflix, mas para seu negócio. Sempre atualizado, sempre seguro, sempre disponível.',
  },
];

export function SaaSSection() {
  return (
    <section id="saas-apps" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-[oklch(0.865_0.127_192.524/0.08)] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-[oklch(0.795_0.145_85.873/0.08)] rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10">
        {/* Main Hero */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight"
          >
            Muito além de website estático.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-xl md:text-2xl text-muted-foreground font-medium"
          >
            Construímos plataformas vivas: SaaS, apps e sites que trabalham inteligentemente com você.
          </motion.p>
        </div>

        {/* Problem Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-20 glass-card rounded-2xl p-8 md:p-12 border border-[oklch(1_0_0/0.1)]"
        >
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Sua rotina é caótica: responde e-mail, fala com cliente, inbound/outbound calls, faz cobrança, compra material, procura supplier, paga funcionário, faz marketing, contabilidade, orçamento, estimativa, posta em rede social. <span className="text-[oklch(0.865_0.127_192.524)] font-semibold">Tudo ao mesmo tempo.</span>
          </p>
          
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            O que construímos não é "website de vitrine". É uma <span className="text-[oklch(0.795_0.145_85.873)] font-semibold">plataforma SaaS viva</span> que se conecta com HubSpot, Gmail, Google Calendar, Mailchimp, Google Forms, Typeform e dezenas de outras ferramentas que você já usa.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Você coloca um <span className="text-[oklch(0.865_0.127_192.524)] font-semibold">agente de vendas respondendo 24h</span>, um <span className="text-[oklch(0.865_0.127_192.524)] font-semibold">agente de cobrança</span> fazendo inbound/outbound calls, <span className="text-[oklch(0.865_0.127_192.524)] font-semibold">fluxos que geram leads</span>, preenchem formulários, disparam e-mails, atualizam CRM e organizam tarefas. Tudo automático.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isGold = service.color === 'gold';
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className={`glass-card rounded-2xl p-8 border ${isGold ? 'border-[oklch(0.795_0.145_85.873/0.3)]' : 'border-[oklch(0.865_0.127_192.524/0.3)]'} hover:neon-border-cyan transition-all duration-300 h-full`}>
                  <div className={`w-14 h-14 rounded-2xl ${isGold ? 'bg-[oklch(0.795_0.145_85.873/0.15)]' : 'bg-[oklch(0.865_0.127_192.524/0.15)]'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${isGold ? 'text-[oklch(0.795_0.145_85.873)]' : 'text-[oklch(0.865_0.127_192.524)]'}`} />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-[oklch(0.865_0.127_192.524)] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Productivity Claim */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-3xl mx-auto mb-20 text-center"
        >
          <div className="glass-card rounded-2xl p-8 md:p-12 border border-[oklch(0.865_0.127_192.524/0.3)]">
            <p className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              <span className="gradient-text-cyan-gold">99% mais produtivo que você</span>
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A plataforma faz contabilidade básica, mostra onde você está errando, identifica gargalos e reduz custo com funcionários, hora extra e erro humano. Tudo rodando enquanto você dorme.
            </p>
          </div>
        </motion.div>

        {/* Aspirational Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="max-w-3xl mx-auto mb-20 text-center"
        >
          <div className="space-y-6">
            <p className="text-2xl md:text-3xl font-bold text-foreground">
              O único problema que você vai ter é <span className="gradient-text-cyan-gold">arrumar tempo para ir para a praia</span>, viajar com a família e aproveitar o mundo.
            </p>
            
            <p className="text-xl text-muted-foreground">
              Você deixa de ser só o CEO apagando incêndio e vira um <span className="text-[oklch(0.795_0.145_85.873)] font-semibold">chairman</span>, olhando um dashboard interativo 24 horas.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              A máquina não pede férias, não fica com preguiça, não esquece tarefa e <span className="text-[oklch(0.865_0.127_192.524)] font-semibold">aprende com machine learning</span>, se adaptando cada dia mais ao seu negócio.
            </p>
          </div>
        </motion.div>

        {/* Education Section */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12"
          >
            Entenda o que construímos (sem jargão técnico)
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-6">
            {educationItems.map((item, index) => {
              const Icon = item.icon;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group"
                >
                  <div className="glass-card rounded-xl p-6 border border-[oklch(1_0_0/0.1)] hover:border-[oklch(0.865_0.127_192.524/0.3)] transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[oklch(0.865_0.127_192.524/0.15)] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-5 h-5 text-[oklch(0.865_0.127_192.524)]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center"
        >
          <Button
            asChild
            className="btn-premium px-8 py-6 text-base font-semibold gap-2"
          >
            <a href="mailto:quantrexllc@gmail.com?subject=Quero construir minha plataforma SaaS com Quantrex">
              Quero meu SaaS
              <CheckCircle2 className="w-5 h-5" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
