import React, { createContext, useContext, useState, useCallback } from "react";

type Language = "en" | "fr";

interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
  t: (en: string, fr: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem("glory-lang");
    return (saved === "fr" ? "fr" : "en") as Language;
  });

  const toggleLanguage = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "fr" : "en";
      localStorage.setItem("glory-lang", next);
      return next;
    });
  }, []);

  const t = useCallback(
    (en: string, fr: string) => (lang === "en" ? en : fr),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
