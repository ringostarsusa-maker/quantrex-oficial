/**
 * Language Detection Service
 * Detects user language from text input
 */

export type DetectedLanguage = 'pt' | 'en' | 'es';

/**
 * Portuguese indicators
 */
const PORTUGUESE_INDICATORS = [
  'olá', 'oi', 'tudo bem', 'como vai', 'obrigado', 'por favor', 'sim', 'não',
  'você', 'seu', 'dela', 'dele', 'mais', 'menos', 'fazer', 'estar', 'ir',
  'que', 'qual', 'quanto', 'quando', 'onde', 'por que', 'porque', 'então',
  'mas', 'porém', 'contudo', 'todavia', 'entretanto', 'assim', 'também',
  'ainda', 'já', 'nunca', 'sempre', 'talvez', 'realmente', 'verdade',
  'legal', 'massa', 'cara', 'pô', 'vamo', 'tá', 'tá bom', 'blz', 'tmj',
];

/**
 * English indicators
 */
const ENGLISH_INDICATORS = [
  'hello', 'hi', 'how are you', 'thank you', 'thanks', 'please', 'yes', 'no',
  'you', 'your', 'her', 'him', 'more', 'less', 'do', 'be', 'go',
  'what', 'which', 'how much', 'when', 'where', 'why', 'because', 'then',
  'but', 'however', 'although', 'though', 'so', 'also', 'too',
  'still', 'already', 'never', 'always', 'maybe', 'really', 'true',
  'cool', 'awesome', 'great', 'nice', 'good', 'bad', 'okay', 'ok',
];

/**
 * Spanish indicators
 */
const SPANISH_INDICATORS = [
  'hola', 'buenos días', 'buenas tardes', 'buenas noches', 'gracias', 'por favor',
  'sí', 'no', 'usted', 'tu', 'su', 'ella', 'él', 'más', 'menos', 'hacer', 'estar',
  'qué', 'cuál', 'cuánto', 'cuándo', 'dónde', 'por qué', 'porque', 'entonces',
  'pero', 'sin embargo', 'aunque', 'así', 'también', 'tampoco',
  'aún', 'ya', 'nunca', 'siempre', 'quizás', 'realmente', 'verdad',
  'genial', 'excelente', 'bueno', 'malo', 'okay', 'vale', 'oye',
];

/**
 * Detect language from text
 */
export function detectLanguage(text: string): DetectedLanguage {
  if (!text || text.trim().length === 0) {
    return 'pt'; // Default to Portuguese
  }

  const lowerText = text.toLowerCase();
  const words = lowerText.split(/\s+/);

  let ptScore = 0;
  let enScore = 0;
  let esScore = 0;

  // Count matches for each language
  words.forEach(word => {
    // Remove punctuation
    const cleanWord = word.replace(/[.,!?;:\-—]/g, '');

    if (PORTUGUESE_INDICATORS.includes(cleanWord)) {
      ptScore += 2;
    }
    if (ENGLISH_INDICATORS.includes(cleanWord)) {
      enScore += 2;
    }
    if (SPANISH_INDICATORS.includes(cleanWord)) {
      esScore += 2;
    }

    // Check for language-specific patterns
    if (cleanWord.includes('ão') || cleanWord.includes('ões') || cleanWord.includes('ã')) {
      ptScore += 3; // Portuguese-specific characters
    }
    if (cleanWord.includes('ñ') || cleanWord.includes('á') || cleanWord.includes('é')) {
      esScore += 2; // Spanish-specific characters
    }
  });

  // Determine language based on scores
  if (ptScore > enScore && ptScore > esScore) {
    return 'pt';
  } else if (enScore > esScore) {
    return 'en';
  } else if (esScore > 0) {
    return 'es';
  }

  // Default to Portuguese if no clear match
  return 'pt';
}

/**
 * Get language name
 */
export function getLanguageName(lang: DetectedLanguage): string {
  const names: Record<DetectedLanguage, string> = {
    pt: 'Português',
    en: 'English',
    es: 'Español',
  };
  return names[lang];
}

/**
 * Get language flag emoji
 */
export function getLanguageFlag(lang: DetectedLanguage): string {
  const flags: Record<DetectedLanguage, string> = {
    pt: '🇧🇷',
    en: '🇺🇸',
    es: '🇪🇸',
  };
  return flags[lang];
}
