"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, locales, LanguageOption } from "@/i18n/translations";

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
    // 1. Read saved locale or cookie on mount
    try {
      const saved = localStorage.getItem("elitempire_locale");
      if (saved) {
        setLocaleState(saved);
      }
    } catch (e) {}

    // 2. Suppress unhandled Chrome extension rejections (e.g. IDM / Video Downloader)
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (
        event.reason &&
        (event.reason.stack?.includes("chrome-extension://") ||
          event.reason.message?.includes("Failed to fetch"))
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    // 3. Inject Google Translate script if not present
    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.onerror = () => {
        console.warn("Google Translate script failed to load.");
      };
      document.body.appendChild(script);

      (window as any).googleTranslateElementInit = () => {
        try {
          if ((window as any).google?.translate?.TranslateElement) {
            new (window as any).google.translate.TranslateElement(
              {
                pageLanguage: "en",
                autoDisplay: false,
              },
              "google_translate_element"
            );

            // Apply saved language if any
            const savedLang = localStorage.getItem("elitempire_locale");
            if (savedLang && savedLang !== "en") {
              setTimeout(() => applyGoogleTranslate(savedLang), 300);
            }
          }
        } catch (err) {
          console.warn("Google Translate init error:", err);
        }
      };
    }

    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  const applyGoogleTranslate = (langCode: string) => {
    try {
      const formattedCode = langCode.toLowerCase();
      const domain = window.location.hostname;

      // Set googtrans cookie for all domain path variations
      document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${domain}`;
      document.cookie = `googtrans=/en/${formattedCode}; path=/;`;
      if (domain.includes(".")) {
        const rootDomain = "." + domain.split(".").slice(-2).join(".");
        document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${rootDomain}`;
      }

      // Try triggering select element
      const selectEl = document.querySelector(".goog-te-combo") as HTMLSelectElement;
      if (selectEl) {
        selectEl.value = formattedCode;
        selectEl.dispatchEvent(new Event("change"));
        selectEl.dispatchEvent(new Event("input"));
      } else {
        // If combo element not rendered yet, retry after short delay or reload
        setTimeout(() => {
          const retrySelect = document.querySelector(".goog-te-combo") as HTMLSelectElement;
          if (retrySelect) {
            retrySelect.value = formattedCode;
            retrySelect.dispatchEvent(new Event("change"));
            retrySelect.dispatchEvent(new Event("input"));
          } else {
            window.location.reload();
          }
        }, 400);
      }
    } catch (e) {
      console.warn("Failed to apply Google Translate:", e);
    }
  };

  const setLocale = (newLocale: string) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("elitempire_locale", newLocale);
    } catch (e) {}
    applyGoogleTranslate(newLocale);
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
      {/* Container for Google Translate widget */}
      <div id="google_translate_element" suppressHydrationWarning className="hidden" />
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
