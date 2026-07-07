"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, RTL_LOCALES, type Dict, type Locale } from "./dictionary";

type Dir = "ltr" | "rtl";

type I18nValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
  dir: Dir;
};

const I18nContext = createContext<I18nValue | null>(null);

const STORAGE_KEY = "portfolio-locale";

function dirFor(locale: Locale): Dir {
  return RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server + first client render use "en" to avoid hydration mismatch.
  const [locale, setLocaleState] = useState<Locale>("en");

  // Adopt the persisted locale after mount.
  useEffect(() => {
    const stored = (typeof localStorage !== "undefined" &&
      localStorage.getItem(STORAGE_KEY)) as Locale | null;
    if (stored && stored in dictionaries) {
      setLocaleState(stored);
    }
  }, []);

  // Keep <html lang/dir> in sync.
  useEffect(() => {
    const el = document.documentElement;
    el.lang = locale;
    el.dir = dirFor(locale);
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, t: dictionaries[locale], dir: dirFor(locale) }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within <LanguageProvider>");
  return ctx;
}
