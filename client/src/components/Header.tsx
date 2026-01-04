// Quantrex LLC - Header Component
// Design: Futuristic Dark Premium - Glassmorphism com ciano e dourado

import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { Button } from '@/components/ui/button';
import { Menu, X, LogIn, CheckCircle2, FlaskConical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';

export function Header() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.features, href: '/features', isRoute: true },
    { label: t.nav.solutions, href: '/solutions', isRoute: true },
    { label: t.nav.saasAppsWebsites, href: '/#saas-apps', isRoute: false },
    { label: t.nav.caseStudies, href: '/case-studies', isRoute: true },
    { label: t.nav.pricing, href: '/pricing', isRoute: true },
    { label: t.nav.contact, href: '/#contact', isRoute: false },
  ];

  const sandboxMenuItem = {
    label: t.nav.sandbox || '🎯 Modo Simulação',
    href: '/dashboard/demo',
    badge: t.nav.sandboxBadge || 'GRÁTIS',
  };

  const isHomePage = location === '/';
  const loginUrl = getLoginUrl();

  const isNavItemActive = (href: string) => {
    return location === href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || !isHomePage
          ? 'bg-[oklch(0.08_0.005_285.823/0.9)] backdrop-blur-xl border-b border-[oklch(1_0_0/0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src="/images/quantrex-logo-new.png" 
                alt="Quantrex" 
                className="h-9 md:h-11 w-auto transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[oklch(0.865_0.127_192.524/0.3)] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight">
              <span className="text-foreground">Quantr</span>
              <span className="text-[oklch(0.865_0.127_192.524)]">ex</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.href);
              
              if (item.isRoute) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors group ${
                      isActive
                        ? 'text-[oklch(0.865_0.127_192.524)]'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[oklch(0.865_0.127_192.524)] to-[oklch(0.795_0.145_85.873)] transition-all duration-300 ${
                      isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                    }`} />
                  </Link>
                );
              } else {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[oklch(0.865_0.127_192.524)] to-[oklch(0.795_0.145_85.873)] group-hover:w-3/4 transition-all duration-300" />
                  </a>
                );
              }
            })}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <LanguageSelector />
            
            {loading ? (
              <div className="w-20 h-9 bg-secondary/50 animate-pulse rounded-full" />
            ) : user ? (
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  className="hidden md:inline-flex rounded-full px-5 py-2 text-sm font-semibold border-[oklch(0.865_0.127_192.524/0.3)] text-[oklch(0.865_0.127_192.524)] hover:bg-[oklch(0.865_0.127_192.524/0.1)] hover:border-[oklch(0.865_0.127_192.524/0.5)] transition-all duration-300"
                >
                  {t.nav.dashboard}
                </Button>
              </Link>
            ) : (
              <a
                href={loginUrl}
                className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)] transition-colors"
              >
                <LogIn className="w-4 h-4" />
                {t.nav.signIn}
              </a>
            )}

            <Button
              asChild
              className="hidden sm:inline-flex btn-premium gap-2"
            >
              <a href="mailto:quantrexllc@gmail.com?subject=Agendar Demonstração">
                <CheckCircle2 className="w-4 h-4" />
                {t.nav.bookDemo}
              </a>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-muted-foreground hover:text-[oklch(0.865_0.127_192.524)] transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[oklch(0.1_0.005_285.823/0.98)] backdrop-blur-xl border-t border-[oklch(1_0_0/0.08)]"
          >
            <div className="container py-4">
              <nav className="flex flex-col gap-1">
                {navItems.map((item, index) => {
                  const isActive = isNavItemActive(item.href);
                  
                  if (item.isRoute) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 ${
                          isActive
                            ? 'text-[oklch(0.865_0.127_192.524)] bg-[oklch(0.865_0.127_192.524/0.1)]'
                            : 'text-muted-foreground hover:text-foreground hover:bg-[oklch(1_0_0/0.05)]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  } else {
                    return (
                      <motion.a
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-[oklch(1_0_0/0.05)] rounded-xl transition-all duration-300"
                      >
                        {item.label}
                      </motion.a>
                    );
                  }
                })}
                
                {/* Sandbox Menu Item - Special Highlighted */}
                <Link
                  href={sandboxMenuItem.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-base font-bold rounded-xl transition-all duration-300 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 text-cyan-400 hover:from-cyan-500/30 hover:to-teal-500/30 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <FlaskConical className="w-5 h-5" />
                    {sandboxMenuItem.label}
                  </span>
                  <span className="px-2 py-0.5 text-xs font-bold bg-cyan-500/30 text-cyan-300 rounded-full">
                    {sandboxMenuItem.badge}
                  </span>
                </Link>
                
                {user ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-4 py-3 text-base font-medium text-[oklch(0.865_0.127_192.524)] hover:bg-[oklch(0.865_0.127_192.524/0.1)] rounded-xl transition-all duration-300"
                  >
                    {t.nav.dashboard}
                  </Link>
                ) : (
                  <a
                    href={loginUrl}
                    className="px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-[oklch(1_0_0/0.05)] rounded-xl transition-all duration-300 flex items-center gap-2"
                  >
                    <LogIn className="w-5 h-5" />
                    {t.nav.signIn}
                  </a>
                )}
                
                <div className="pt-4 mt-2 border-t border-[oklch(1_0_0/0.08)]">
                  <Button 
                    asChild
                    className="w-full btn-premium py-3 font-semibold"
                  >
                    <a href="mailto:quantrexllc@gmail.com?subject=Agendar Demonstração" className="flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      {t.nav.bookDemo}
                    </a>
                  </Button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
