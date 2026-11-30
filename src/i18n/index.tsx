import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ptBR } from './pt-BR';
import { enUS } from './en-US';

export const supportedLanguages = ['pt-BR', 'en-US'] as const;
export type Language = (typeof supportedLanguages)[number];
export type TranslationKey = keyof typeof ptBR;
export type Translator = (key: TranslationKey) => string;

const translations: Record<Language, Record<TranslationKey, string>> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};

export function isLanguage(value: string | null): value is Language {
  return value === 'pt-BR' || value === 'en-US';
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translator;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage deve ser usado dentro de LanguageProvider.');
  }
  return context;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const storedLanguage = localStorage.getItem('language');
      return isLanguage(storedLanguage) ? storedLanguage : 'pt-BR';
    } catch {
      return 'pt-BR';
    }
  });

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    try {
      localStorage.setItem('language', nextLanguage);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const t = useMemo<Translator>(() => {
    const dictionary = translations[language];
    return (key) => dictionary[key];
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
