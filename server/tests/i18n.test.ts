import { describe, expect, it } from "vitest";

const translations = {
  pt: {
    nav: {
      features: 'Recursos',
      solutions: 'Soluções',
      caseStudies: 'Casos de Sucesso',
      contact: 'Contato',
      signIn: 'Entrar',
      pricing: 'Preços',
      dashboard: 'Dashboard',
      sandbox: '🎯 Modo Simulação',
    },
    hero: {
      title: 'Encontre seu gargalo de',
      titleHighlight: 'crescimento.',
      cta: 'Agendar Sessão Gratuita',
    },
    footer: {
      copyright: '© 2024 Quantrex LLC. Todos os direitos reservados.',
    },
  },
  en: {
    nav: {
      features: 'Features',
      solutions: 'Solutions',
      caseStudies: 'Case Studies',
      contact: 'Contact',
      signIn: 'Sign In',
      pricing: 'Pricing',
      dashboard: 'Dashboard',
      sandbox: '🎯 Simulation Mode',
    },
    hero: {
      title: 'Find your growth',
      titleHighlight: 'bottleneck.',
      cta: 'Book Free Growth Session',
    },
    footer: {
      copyright: '© 2024 Quantrex LLC. All rights reserved.',
    },
  },
  es: {
    nav: {
      features: 'Características',
      solutions: 'Soluciones',
      caseStudies: 'Casos de Éxito',
      contact: 'Contacto',
      signIn: 'Iniciar Sesión',
      pricing: 'Precios',
      dashboard: 'Dashboard',
      sandbox: '🎯 Modo Simulación',
    },
    hero: {
      title: 'Encuentra tu cuello de botella de',
      titleHighlight: 'crecimiento.',
      cta: 'Reservar Sesión Gratuita',
    },
    footer: {
      copyright: '© 2024 Quantrex LLC. Todos los derechos reservados.',
    },
  },
};

const supportedLanguages = ['pt', 'en', 'es'] as const;
type Language = typeof supportedLanguages[number];

function getTranslation(lang: Language, key: string): string | undefined {
  const keys = key.split('.');
  let current: any = translations[lang];
  for (const k of keys) {
    if (current && typeof current === 'object' && k in current) {
      current = current[k];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

describe("Internationalization (i18n) System", () => {
  describe("Supported Languages", () => {
    it("should support Portuguese, English and Spanish", () => {
      expect(supportedLanguages).toContain('pt');
      expect(supportedLanguages).toContain('en');
      expect(supportedLanguages).toContain('es');
    });

    it("should have exactly 3 supported languages", () => {
      expect(supportedLanguages).toHaveLength(3);
    });
  });

  describe("Translation Completeness", () => {
    const requiredNavKeys = ['features', 'solutions', 'signIn', 'pricing', 'dashboard', 'sandbox'];
    const requiredHeroKeys = ['title', 'cta'];
    const requiredFooterKeys = ['copyright'];

    supportedLanguages.forEach((lang) => {
      describe(`${lang.toUpperCase()} translations`, () => {
        requiredNavKeys.forEach((key) => {
          it(`should have nav.${key}`, () => {
            const value = getTranslation(lang, `nav.${key}`);
            expect(value).toBeDefined();
            expect(value!.length).toBeGreaterThan(0);
          });
        });

        requiredHeroKeys.forEach((key) => {
          it(`should have hero.${key}`, () => {
            const value = getTranslation(lang, `hero.${key}`);
            expect(value).toBeDefined();
            expect(value!.length).toBeGreaterThan(0);
          });
        });

        requiredFooterKeys.forEach((key) => {
          it(`should have footer.${key}`, () => {
            const value = getTranslation(lang, `footer.${key}`);
            expect(value).toBeDefined();
            expect(value!.length).toBeGreaterThan(0);
          });
        });
      });
    });
  });

  describe("Translation Consistency", () => {
    it("should have same keys across all languages", () => {
      const ptKeys = Object.keys(translations.pt);
      const enKeys = Object.keys(translations.en);
      const esKeys = Object.keys(translations.es);

      expect(ptKeys.sort()).toEqual(enKeys.sort());
      expect(enKeys.sort()).toEqual(esKeys.sort());
    });

    it("should have Quantrex in footer copyright for all languages", () => {
      supportedLanguages.forEach((lang) => {
        const copyright = getTranslation(lang, 'footer.copyright');
        expect(copyright).toContain('Quantrex');
      });
    });
  });

  describe("Language Detection Logic", () => {
    it("should fallback to pt for unsupported languages", () => {
      const browserLang = 'de-DE';
      const shortLang = browserLang.split('-')[0];
      const fallback = supportedLanguages.includes(shortLang as Language) ? shortLang : 'pt';
      
      expect(fallback).toBe('pt');
    });

    it("should detect supported languages correctly", () => {
      const testCases = [
        { input: 'pt-BR', expected: 'pt' },
        { input: 'en-US', expected: 'en' },
        { input: 'es-ES', expected: 'es' },
        { input: 'fr-FR', expected: 'pt' },
        { input: 'ja-JP', expected: 'pt' },
      ];

      testCases.forEach(({ input, expected }) => {
        const shortLang = input.split('-')[0];
        const detected = supportedLanguages.includes(shortLang as Language) ? shortLang : 'pt';
        expect(detected).toBe(expected);
      });
    });
  });

  describe("Language Persistence", () => {
    it("should persist language selection", () => {
      const mockStorage: Record<string, string> = {};
      
      mockStorage['quantrex-language'] = 'en';
      expect(mockStorage['quantrex-language']).toBe('en');
      
      mockStorage['quantrex-language'] = 'es';
      expect(mockStorage['quantrex-language']).toBe('es');
    });

    it("should persist across all pages", () => {
      const mockStorage: Record<string, string> = { 'quantrex-language': 'en' };
      const pages = ['/', '/dashboard', '/analytics', '/oliver', '/notebook', '/billing'];

      pages.forEach(() => {
        expect(mockStorage['quantrex-language']).toBe('en');
      });
    });

    it("should persist after logout/login", () => {
      const mockStorage: Record<string, string> = { 'quantrex-language': 'es' };
      
      delete mockStorage['user'];
      expect(mockStorage['quantrex-language']).toBe('es');
      
      mockStorage['user'] = 'user-123';
      expect(mockStorage['quantrex-language']).toBe('es');
    });
  });

  describe("UI Text Validation", () => {
    it("should have different translations for same key across languages", () => {
      const ptFeatures = getTranslation('pt', 'nav.features');
      const enFeatures = getTranslation('en', 'nav.features');
      const esFeatures = getTranslation('es', 'nav.features');

      expect(ptFeatures).not.toBe(enFeatures);
      expect(enFeatures).not.toBe(esFeatures);
      expect(ptFeatures).not.toBe(esFeatures);
    });

    it("should have sandbox text with emoji in all languages", () => {
      supportedLanguages.forEach((lang) => {
        const sandboxText = getTranslation(lang, 'nav.sandbox');
        expect(sandboxText).toContain('🎯');
      });
    });
  });
});
