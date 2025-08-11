import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import enCommon from './locales/en/common.json';
import esCommon from './locales/es/common.json';
import ptCommon from './locales/pt/common.json';
import deCommon from './locales/de/common.json';
import albCommon from './locales/alb/common.json';
import zhCommon from './locales/zh/common.json';

// Translation resources configuration
const resources = {
  en: { common: enCommon },
  es: { common: esCommon },
  pt: { common: ptCommon },
  de: { common: deCommon },
  alb: { common: albCommon },
  zh: { common: zhCommon }
};

// Initialize i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false, // Set to true for development debugging
    
    // Language detection options
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },

    // React and interpolation settings
    interpolation: {
      escapeValue: false, // React already escapes by default
    },
    defaultNS: 'common',
    ns: ['common'],
    react: {
      useSuspense: false,
    },
  });

export default i18n;
