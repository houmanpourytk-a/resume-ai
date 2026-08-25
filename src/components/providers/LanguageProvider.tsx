"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { LANG_STORAGE_KEY, languageMeta, Language } from "@/lib/i18n";

type LanguageContextValue = {
  language: Language;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyLanguage(language: Language) {
  if (typeof document === "undefined") return;
  const meta = languageMeta[language];
  document.documentElement.lang = meta.htmlLang;
  document.documentElement.dir = meta.dir;
  document.body.dataset.lang = language;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    const next: Language = saved === "fa" || saved === "en" ? saved : "en";
    setLanguageState(next);
    applyLanguage(next);
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    applyLanguage(nextLanguage);
    window.localStorage.getItem(LANG_STORAGE_KEY);
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLanguage);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "fa" ? "en" : "fa");
  }, [language, setLanguage]);

  const dir = languageMeta[language].dir;

  const value = useMemo(
    () => ({ language, dir, isRtl: dir === "rtl", setLanguage, toggleLanguage }),
    [language, dir, setLanguage, toggleLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}