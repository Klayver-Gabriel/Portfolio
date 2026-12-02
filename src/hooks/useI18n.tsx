import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_LOCALE, type LocaleCode, type LocalizedList, type LocalizedText } from '@/domain/types/i18n';
import { isSupportedLocale, SUPPORTED_LOCALES } from '@/config/site';
import {
  getDictionary,
  resolveLocalizedList,
  resolveLocalizedText,
} from '@/config/translations';
import type { TranslationDictionary } from '@/config/translations/pt-BR';

interface I18nContextValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  t: TranslationDictionary;
  l: (value: LocalizedText | undefined) => string;
  ll: (value: LocalizedList | undefined) => string[];
}

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = 'portfolio_locale';

function getInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isSupportedLocale(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_LOCALE;
}

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: LocaleCode;
}) {
  const [locale, setLocaleState] = useState<LocaleCode>(initialLocale ?? getInitialLocale);

  useEffect(() => {
    const descriptor = SUPPORTED_LOCALES.find((item) => item.code === locale);
    document.documentElement.lang = descriptor?.htmlLang ?? locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors
    }
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const dictionary = getDictionary(locale);
    return {
      locale,
      setLocale: setLocaleState,
      t: dictionary,
      l: (val) => resolveLocalizedText(val, locale),
      ll: (val) => resolveLocalizedList(val, locale),
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
