"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "ne" | "en";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("ne");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("preferredLanguage") as Language;
    if (savedLang === "ne" || savedLang === "en") {
      setLang(savedLang);
    } else {
      const match = document.cookie.match(/(^| )preferredLanguage=([^;]+)/);
      if (match && (match[2] === "ne" || match[2] === "en")) {
        setLang(match[2] as Language);
      }
    }
    setMounted(true);
  }, []);

  const updateLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("preferredLanguage", newLang);
    document.cookie = `preferredLanguage=${newLang}; path=/; max-age=31536000; sameSite=lax`;
  };

  const toggleLanguage = () => {
    updateLang(lang === "ne" ? "en" : "ne");
  };

  return (
    <LanguageContext.Provider value={{ lang: mounted ? lang : "ne", setLang: updateLang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
