import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { en } from './dictionaries/en';
import { hi } from './dictionaries/hi';
import { ml } from './dictionaries/ml';
import { ta } from './dictionaries/ta';
import { LANGUAGE_OPTIONS } from './helpers';
import type { LanguageCode, TranslationSchema } from './types';

export const LANGUAGE_STORAGE_KEY = 'tdb_lang_v1';

const DICTIONARIES: Record<LanguageCode, TranslationSchema> = {
  en,
  ml,
  ta,
  hi,
};

function isLanguageCode(value: string | null): value is LanguageCode {
  return value === 'en' || value === 'ml' || value === 'ta' || value === 'hi';
}

function readInitialLanguage(): LanguageCode {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguageCode(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage read failures gracefully
  }
  return 'en';
}

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() =>
    readInitialLanguage(),
  );

  useEffect(() => {
    const option = LANGUAGE_OPTIONS.find((item) => item.code === language);
    document.documentElement.lang = option?.htmlLang ?? 'en';
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write failures gracefully
    }
  }, [language]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: DICTIONARIES[language],
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider.');
  }
  return ctx;
}
