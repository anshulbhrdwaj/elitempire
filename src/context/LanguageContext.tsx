"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { translations, locales, type LanguageOption } from "@/i18n/translations";

interface LanguageContextType {
  locale: string;
  setLocale: (locale: string) => void;
  t: (path: string, fallback?: string) => string;
  availableLocales: LanguageOption[];
}

const defaultTranslate = (path: string, fallback?: string, currentLocale: string = "en"): string => {
  const keys = path.split(".");
  let current: any = (translations as any)[currentLocale] || (translations as any)["en"];

  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = current[key];
    } else {
      let fallbackCurrent: any = (translations as any)["en"];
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

const defaultContextValue: LanguageContextType = {
  locale: "en",
  setLocale: () => {},
  t: (path: string, fallback?: string) => defaultTranslate(path, fallback, "en"),
  availableLocales: locales,
};

const LanguageContext = createContext<LanguageContextType>(defaultContextValue);

export function LanguageProvider({ children }: { children?: React.ReactNode }) {
  const [locale, setLocaleState] = useState<string>("en");

  useEffect(() => {
    // 1. Detect if client is a bot/crawler (Googlebot, Bingbot, etc.) to prevent interfering with indexing
    const isBot =
      typeof navigator !== "undefined" &&
      /bot|crawler|spider|googlebot|bingbot|lighthouse|headless/i.test(navigator.userAgent || "");

    // 2. Read saved locale on mount for human visitors
    if (!isBot) {
      try {
        const saved = localStorage.getItem("elitempire_locale");
        if (saved) {
          setLocaleState(saved);
        }
      } catch (e) {}
    }

    // 3. Listen to custom locale sync events across islands
    const handleLocaleSync = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail && customEvent.detail !== locale) {
        setLocaleState(customEvent.detail);
      }
    };
    window.addEventListener("elitempire_locale_change", handleLocaleSync);

    // 4. Suppress unhandled extension rejections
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

    // 5. Inject Google Translate script only for human users (never for crawlers)
    if (!isBot && typeof document !== "undefined" && !document.getElementById("google-translate-script")) {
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
      window.removeEventListener("elitempire_locale_change", handleLocaleSync);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  const applyGoogleTranslate = (langCode: string) => {
    try {
      const formattedCode = langCode.toLowerCase();
      const domain = window.location.hostname;

      document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${domain}`;
      document.cookie = `googtrans=/en/${formattedCode}; path=/;`;
      if (domain.includes(".")) {
        const rootDomain = "." + domain.split(".").slice(-2).join(".");
        document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${rootDomain}`;
      }

      const selectEl = document.querySelector(".goog-te-combo") as HTMLSelectElement;
      if (selectEl) {
        selectEl.value = formattedCode;
        selectEl.dispatchEvent(new Event("change"));
        selectEl.dispatchEvent(new Event("input"));
      } else {
        setTimeout(() => {
          const retrySelect = document.querySelector(".goog-te-combo") as HTMLSelectElement;
          if (retrySelect) {
            retrySelect.value = formattedCode;
            retrySelect.dispatchEvent(new Event("change"));
            retrySelect.dispatchEvent(new Event("input"));
          }
        }, 400);
      }
    } catch (e) {
      console.warn("Failed to apply Google Translate:", e);
    }
  };

  const setLocale = useCallback((newLocale: string) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("elitempire_locale", newLocale);
      window.dispatchEvent(new CustomEvent("elitempire_locale_change", { detail: newLocale }));
    } catch (e) {}
    applyGoogleTranslate(newLocale);
  }, []);

  const t = useCallback((path: string, fallback?: string): string => {
    return defaultTranslate(path, fallback, locale);
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, availableLocales: locales }}>
      <div id="google_translate_element" suppressHydrationWarning className="hidden" />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  const [localLocale, setLocalLocale] = useState<string>(() => {
    if (typeof window !== "undefined") {
      try {
        return localStorage.getItem("elitempire_locale") || "en";
      } catch (e) {}
    }
    return "en";
  });

  useEffect(() => {
    const handleLocaleSync = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setLocalLocale(customEvent.detail);
      }
    };
    window.addEventListener("elitempire_locale_change", handleLocaleSync);
    return () => window.removeEventListener("elitempire_locale_change", handleLocaleSync);
  }, []);

  if (context && context.setLocale !== defaultContextValue.setLocale) {
    return context;
  }

  // Island fallback when rendered independently
  const setLocale = (newLocale: string) => {
    try {
      localStorage.setItem("elitempire_locale", newLocale);
      window.dispatchEvent(new CustomEvent("elitempire_locale_change", { detail: newLocale }));
    } catch (e) {}
  };

  return {
    locale: localLocale,
    setLocale,
    t: (path: string, fallback?: string) => defaultTranslate(path, fallback, localLocale),
    availableLocales: locales,
  };
}
