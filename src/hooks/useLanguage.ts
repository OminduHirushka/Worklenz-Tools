import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '@/i18n';

const languageMap: Record<SupportedLanguage, string> = {
  en: 'EN',
  es: 'ES',
  pt: 'PT',
  de: 'DE',
  alb: 'ALB',
  zh: 'ZH'
} as const;

const reverseLanguageMap: Record<string, SupportedLanguage> = {
  'EN': 'en',
  'ES': 'es',
  'PT': 'pt',
  'DE': 'de',
  'ALB': 'alb',
  'ZH': 'zh'
} as const;

export interface UseLanguageReturn {
  currentLanguage: string;
  changeLanguage: (langCode: string) => void;
  availableLanguages: string[];
  isLanguageSupported: (lang: string) => boolean;
}

export const useLanguage = (): UseLanguageReturn => {
  const { i18n } = useTranslation();

  const currentLanguage = languageMap[i18n.language as SupportedLanguage] || 'EN';

  const changeLanguage = (langCode: string): void => {
    const i18nCode = reverseLanguageMap[langCode];
    if (i18nCode && SUPPORTED_LANGUAGES.includes(i18nCode)) {
      i18n.changeLanguage(i18nCode);
    }
  };

  const isLanguageSupported = (lang: string): boolean => {
    return SUPPORTED_LANGUAGES.includes(lang as SupportedLanguage);
  };

  return {
    currentLanguage,
    changeLanguage,
    availableLanguages: Object.keys(reverseLanguageMap),
    isLanguageSupported,
  };
};
