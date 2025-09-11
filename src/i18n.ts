import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation imports with dynamic loading for better performance
import enCommon from '@/locales/en/common.json';
import esCommon from '@/locales/es/common.json';
import ptCommon from '@/locales/pt/common.json';
import deCommon from '@/locales/de/common.json';
import albCommon from '@/locales/alb/common.json';
import zhCommon from '@/locales/zh/common.json';

// Optimized translation resources configuration
const resources = {
  en: { common: enCommon },
  es: { common: esCommon },
  pt: { common: ptCommon },
  de: { common: deCommon },
  alb: { common: albCommon },
  zh: { common: zhCommon }
} as const;

// Available languages constant
export const SUPPORTED_LANGUAGES = ['en', 'es', 'pt', 'de', 'alb', 'zh'] as const;
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

// Initialize i18next with optimized configuration
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'i18nextLng',
      caches: ['localStorage'],
      excludeCacheFor: ['cimode'],
    },

    interpolation: {
      escapeValue: false,
    },
    defaultNS: 'common',
    ns: ['common'],
    react: {
      useSuspense: false,
      transSupportBasicHtmlNodes: true,
      transKeepBasicHtmlNodesFor: ['br', 'strong', 'i', 'em'],
    },

    load: 'languageOnly',
    cleanCode: true,
    initImmediate: false,
  });

export default i18n;
