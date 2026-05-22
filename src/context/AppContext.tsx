"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/data/translations";

type Language = "uz" | "en" | "ru";
type Mood = "cyber" | "crimson" | "glass";

interface AppContextType {
  language: Language;
  mood: Mood;
  setLanguage: (lang: Language) => void;
  setMood: (mood: Mood) => void;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("uz");
  const [mood, setMoodState] = useState<Mood>("cyber");

  useEffect(() => {
    // Load initial values from localStorage on client-side
    const savedLang = localStorage.getItem("chust_language") as Language;
    const savedMood = localStorage.getItem("chust_mood") as Mood;

    setTimeout(() => {
      if (savedLang && ["uz", "en", "ru"].includes(savedLang)) {
        setLanguageState(savedLang);
      }
      if (savedMood && ["cyber", "crimson", "glass"].includes(savedMood)) {
        setMoodState(savedMood);
        document.documentElement.setAttribute("data-mood", savedMood);
      } else {
        document.documentElement.setAttribute("data-mood", "cyber");
      }
    }, 0);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("chust_language", lang);
  };

  const setMood = (newMood: Mood) => {
    setMoodState(newMood);
    localStorage.setItem("chust_mood", newMood);
    document.documentElement.setAttribute("data-mood", newMood);
  };

  const t = (key: string): string => {
    const keys = key.split(".");
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    let current: any = translations[language];

    // Fallback to English if current translation object isn't resolved properly
    if (!current) {
      current = translations["en"];
    }

    for (const k of keys) {
      if (current && typeof current === "object" && k in current) {
        current = current[k];
      } else {
        // Fallback search in English dictionary
        /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
        let engCurrent: any = translations["en"];
        for (const ek of keys) {
          if (engCurrent && typeof engCurrent === "object" && ek in engCurrent) {
            engCurrent = engCurrent[ek];
          } else {
            engCurrent = null;
            break;
          }
        }
        if (typeof engCurrent === "string") {
          return engCurrent;
        }
        return key;
      }
    }

    if (Array.isArray(current)) {
      return current.join(", ");
    }

    return typeof current === "string" ? current : key;
  };

  return (
    <AppContext.Provider value={{ language, mood, setLanguage, setMood, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppContextProvider");
  }
  return context;
}
