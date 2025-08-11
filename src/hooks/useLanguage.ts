import { useTranslation } from 'react-i18next';

// Language mapping between i18n codes and display codes
const languageMap: Record<string, string> = {
  en: 'EN',
  es: 'ES', 
  pt: 'PT',
  de: 'DE',
  alb: 'ALB',
  zh: 'ZH'
};

const reverseLanguageMap: Record<string, string> = {
  'EN': 'en',
  'ES': 'es',
  'PT': 'pt', 
  'DE': 'de',
  'ALB': 'alb',
  'ZH': 'zh'
};

export const useLanguage = () => {
  const { i18n } = useTranslation();
  
  const currentLanguage = languageMap[i18n.language as keyof typeof languageMap] || 'EN';
  
  const changeLanguage = (langCode: string): void => {
    const i18nCode = reverseLanguageMap[langCode as keyof typeof reverseLanguageMap];
    if (i18nCode) {
      i18n.changeLanguage(i18nCode);
    }
  };
  
  return {
    currentLanguage,
    changeLanguage,
    availableLanguages: Object.keys(reverseLanguageMap)
  };
};
