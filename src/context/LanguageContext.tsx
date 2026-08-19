"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Locale, translations, locales, LanguageOption } from "@/i18n/translations";

interface LanguageContextType {
  locale: string;
  setLocale: (locale: string) => void;
  t: (path: string, fallback?: string) => string;
  availableLocales: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<string>("en");

  useEffect(() => {
    // 1. Check saved locale
    try {
      const saved = localStorage.getItem("elitempire_locale");
      if (saved) {
        setLocaleState(saved);
      }
    } catch (e) {
      // Storage unavailable fallback
    }

    // 2. Suppress unhandled extension rejections (e.g. Chrome extensions intercepting fetch)
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (
        event.reason &&
        (event.reason.stack?.includes("chrome-extension://") ||
          event.reason.message?.includes("Failed to fetch"))
      ) {
        event.preventDefault(); // Silence third-party extension fetch errors
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    // 3. Inject Google Translate script dynamically if not present
    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.onerror = () => {
        console.warn("Google Translate failed to load.");
      };
      document.body.appendChild(script);

      (window as any).googleTranslateElementInit = () => {
        try {
          if ((window as any).google?.translate?.TranslateElement) {
            new (window as any).google.translate.TranslateElement(
              {
                pageLanguage: "en",
                layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
                autoDisplay: false,
              },
              "google_translate_element"
            );

            const savedLang = localStorage.getItem("elitempire_locale");
            if (savedLang && savedLang !== "en") {
              setTimeout(() => triggerGoogleTranslate(savedLang), 500);
            }
          }
        } catch (err) {
          console.warn("Google Translate initialization error:", err);
        }
      };
    }

    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  const triggerGoogleTranslate = (langCode: string) => {
    try {
      const formattedCode = langCode.toLowerCase();
      document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${window.location.hostname}`;
      document.cookie = `googtrans=/en/${formattedCode}; path=/;`;

      const selectEl = document.querySelector(".goog-te-combo") as HTMLSelectElement;
      if (selectEl) {
        selectEl.value = formattedCode;
        selectEl.dispatchEvent(new Event("change"));
      }
    } catch (e) {
      console.warn("Failed to set Google Translate language:", e);
    }
  };

  const setLocale = (newLocale: string) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("elitempire_locale", newLocale);
    } catch (e) {}
    triggerGoogleTranslate(newLocale);
  };

  const t = (path: string, fallback?: string): string => {
    const keys = path.split(".");
    let current: any = translations[locale] || translations["en"];
    
    for (const key of keys) {
      if (current && typeof current === "object" && key in current) {
        current = current[key];
      } else {
        // Fallback to English
        let fallbackCurrent: any = translations["en"];
        for (const fKey of keys) {
          if (fallbackCurrent && typeof fallbackCurrent === "object" && fKey in fallbackCurrent) {
            fallbackCurrent = fallbackCurrent[fKey];
          } else {
            return fallback || path;
          }
        }
        return typeof fallbackCurrent === "string" ? fallbackCurrent : fallback || path;
      }
    }
    return typeof current === "string" ? current : fallback || path;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, availableLocales: locales }}>
      {/* Hidden container for Google Translate widget */}
      <div id="google_translate_element" suppressHydrationWarning style={{ display: "none" }} />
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
