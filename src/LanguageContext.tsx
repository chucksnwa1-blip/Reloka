import React, { createContext, useContext, useEffect, useState } from 'react';
import { SupportedLanguage, LANGUAGE_OPTIONS, LanguageOption, translations } from './i18n/translations';

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  currentLanguageOption: LanguageOption;
  t: (key: string, defaultValue?: string) => string;
  languages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('reloka_language');
        if (saved && (saved === 'en' || saved === 'fr' || saved === 'es' || saved === 'de')) {
          return saved as SupportedLanguage;
        }
        // Fallback to browser language if supported
        const browserLang = navigator.language.slice(0, 2);
        if (browserLang === 'fr' || browserLang === 'es' || browserLang === 'de') {
          return browserLang as SupportedLanguage;
        }
      } catch (e) {
        console.warn('Failed to parse saved language:', e);
      }
    }
    return 'en';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('reloka_language', language);
        document.documentElement.lang = language;
      } catch (e) {
        console.warn('Failed to save language setting:', e);
      }
    }
  }, [language]);

  const setLanguage = (newLang: SupportedLanguage) => {
    setLanguageState(newLang);
  };

  const currentLanguageOption = LANGUAGE_OPTIONS.find(l => l.code === language) || LANGUAGE_OPTIONS[0];

  const t = (key: string, defaultValue?: string): string => {
    const dict = translations[language];
    if (dict && dict[key]) {
      return dict[key];
    }
    // Fallback to English dictionary
    if (translations['en'] && translations['en'][key]) {
      return translations['en'][key];
    }
    return defaultValue || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, currentLanguageOption, t, languages: LANGUAGE_OPTIONS }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
