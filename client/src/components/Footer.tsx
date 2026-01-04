// Quantrex LLC - Footer Component
// Design: Futuristic Dark Premium - Footer profissional com glassmorphism

import { useLanguage } from '@/contexts/LanguageContext';
import { Linkedin, Twitter, Youtube, Github, Mail, Heart } from 'lucide-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    {
      title: t.footer.product,
      links: [
        { label: t.footer.links.features, href: '/#features' },
        { label: t.footer.links.pricing, href: '/#pricing' },
        { label: t.footer.links.integrations, href: '/#integrations' },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { label: t.footer.links.about, href: '/about', isRoute: true },
        { label: t.footer.links.careers, href: '/#careers' },
        { label: t.footer.links.contact, href: '/#contact' },
      ],
    },
    {
      title: t.footer.resources,
      links: [
        { label: t.footer.links.blog, href: '/#blog' },
        { label: t.footer.links.documentation, href: '/#docs' },
        { label: t.footer.links.support, href: '/#support' },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { label: t.footer.links.privacy, href: '/#privacy' },
        { label: t.footer.links.terms, href: '/#terms' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-background border-t border-[oklch(1_0_0/0.1)] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[oklch(0.865_0.127_192.524/0.05)] rounded-full blur-[100px]" />
      </div>

      <div className="container py-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <motion.div 
            className="col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="inline-block group">
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-foreground">Quantr</span>
                <span className="gradient-text-cyan-gold">ex</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed max-w-xs text-muted-foreground">
              {t.footer.description}
            </p>
            
            {/* Email Contact */}
            <a 
              href="mailto:quantrexllc@gmail.com" 
              className="flex items-center gap-2 mt-4 text-sm text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)] transition-colors group"
            >
              <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
              quantrexllc@gmail.com
            </a>
            
            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg glass-card border border-[oklch(1_0_0/0.1)] hover:border-[oklch(0.865_0.127_192.524/0.3)] flex items-center justify-center transition-all duration-300 hover:neon-border-cyan text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)]"
                  aria-label={social.label}
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {footerLinks.map((column, colIndex) => (
            <motion.div 
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: colIndex * 0.1 }}
            >
              <h3 className="text-foreground font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {'isRoute' in link && link.isRoute ? (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)] transition-colors group inline-flex items-center gap-1"
                      >
                        {link.label}
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)] transition-colors group inline-flex items-center gap-1"
                      >
                        {link.label}
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-12 pt-8 border-t border-[oklch(1_0_0/0.08)] flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            {t.footer.copyright}
            <Heart className="w-3 h-3 text-[oklch(0.865_0.127_192.524)] fill-current" />
          </p>
          <div className="flex items-center gap-6">
            <a href="/#privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.footer.links.privacy}
            </a>
            <a href="/#terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.footer.links.terms}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
