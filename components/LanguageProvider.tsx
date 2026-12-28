"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  dictionaries,
  localeStorageKey,
  type Copy,
  type Locale,
} from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  copy: Copy;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = defaultLocale;
    window.localStorage.removeItem(localeStorageKey);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale: defaultLocale,
      copy: dictionaries[defaultLocale],
    }),
    [],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
