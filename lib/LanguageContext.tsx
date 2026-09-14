"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import {
  Language,
  TranslationSchema,
  translations,
} from "./i18n/translations";
import {
  dashboardTranslations,
  DashboardTranslationsSchema,
} from "./i18n/dashboardTranslations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationSchema;
  dt: DashboardTranslationsSchema;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const STORAGE_KEY = "blipzy_lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === "fr" || saved === "en") {
        setLanguageState(saved);
        document.documentElement.lang = saved;
      } else {
        const browserLang = navigator.language?.toLowerCase();
        if (browserLang && browserLang.startsWith("en")) {
          setLanguageState("en");
          document.documentElement.lang = "en";
        } else {
          setLanguageState("fr");
          document.documentElement.lang = "fr";
        }
      }
    } catch {
      // localStorage may be disabled
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === "fr" ? "en" : "fr";
      try {
        localStorage.setItem(STORAGE_KEY, next);
        document.documentElement.lang = next;
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const t = useMemo(() => translations[language], [language]);
  const dt = useMemo(() => dashboardTranslations[language], [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      dt,
    }),
    [language, setLanguage, toggleLanguage, t, dt]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export type { Language, TranslationSchema, DashboardTranslationsSchema };
