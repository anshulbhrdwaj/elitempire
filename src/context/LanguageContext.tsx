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

// ── Google Translate, loaded on demand.
//
// This used to be injected on every page load, on every page — a third-party
// script plus its DOM mutation observers on the critical path for the ~all-English
// majority. It is now pulled in only when a non-English locale is actually in
// play: either one was stored from a previous visit, or the user just picked one.
//
// Module-scoped so the promise survives provider remounts and is shared by the
// island fallback in useLanguage().
let gtReady: Promise<void> | null = null;
let bootApplied = false;

function ensureGoogleTranslate(): Promise<void> {
  if (gtReady) return gtReady;
  if (typeof document === "undefined") return Promise.resolve();

  gtReady = new Promise<void>((resolve) => {
    // The host element normally comes from LanguageProvider, but that provider is
    // not mounted in BaseLayout — every consumer runs through the island fallback
    // in useLanguage() — so create it here rather than depend on it existing.
    if (!document.getElementById("google_translate_element")) {
      const host = document.createElement("div");
      host.id = "google_translate_element";
      host.className = "hidden";
      document.body.appendChild(host);
    }

    (window as any).googleTranslateElementInit = () => {
      try {
        if ((window as any).google?.translate?.TranslateElement) {
          new (window as any).google.translate.TranslateElement(
            { pageLanguage: "en", autoDisplay: false },
            "google_translate_element"
          );
        }
      } catch (err) {
        console.warn("Google Translate init error:", err);
      }
      resolve();
    };

    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.onerror = () => {
      console.warn("Google Translate script failed to load.");
      resolve();
    };
    document.body.appendChild(script);
  });

  return gtReady;
}

async function applyGoogleTranslate(langCode: string) {
  try {
    const formattedCode = langCode.toLowerCase();
    const domain = window.location.hostname;

    // Cookies first: if the widget never comes up, a reload still lands on the
    // right language.
    document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${domain}`;
    document.cookie = `googtrans=/en/${formattedCode}; path=/;`;
    if (domain.includes(".")) {
      const rootDomain = "." + domain.split(".").slice(-2).join(".");
      document.cookie = `googtrans=/en/${formattedCode}; path=/; domain=${rootDomain}`;
    }

    await ensureGoogleTranslate();

    const poke = (el: HTMLSelectElement) => {
      el.value = formattedCode;
      el.dispatchEvent(new Event("change"));
      el.dispatchEvent(new Event("input"));
    };

    const selectEl = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
    if (selectEl) {
      poke(selectEl);
      return;
    }

    setTimeout(() => {
      const retrySelect = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (retrySelect) poke(retrySelect);
      else window.location.reload();
    }, 400);
  } catch (e) {
    console.warn("Failed to apply Google Translate:", e);
  }
}

export function LanguageProvider({ children }: { children?: React.ReactNode }) {
  const [locale, setLocaleState] = useState<string>("en");

  useEffect(() => {
    // 1. Read saved locale on mount. Only a non-English one needs the widget.
    try {
      const saved = localStorage.getItem("elitempire_locale");
      if (saved) {
        setLocaleState(saved);
        if (saved !== "en") applyGoogleTranslate(saved);
      }
    } catch (e) {}

    // 2. Listen to custom locale sync events across islands
    const handleLocaleSync = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail && customEvent.detail !== locale) {
        setLocaleState(customEvent.detail);
      }
    };
    window.addEventListener("elitempire_locale_change", handleLocaleSync);

    // 3. Suppress unhandled Chrome extension rejections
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

    return () => {
      window.removeEventListener("elitempire_locale_change", handleLocaleSync);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  const setLocale = useCallback((newLocale: string) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem("elitempire_locale", newLocale);
      window.dispatchEvent(new CustomEvent("elitempire_locale_change", { detail: newLocale }));
    } catch (e) {}
    // Switching back to English before the widget was ever loaded is a no-op —
    // the page is already in its source language.
    if (newLocale !== "en" || gtReady) applyGoogleTranslate(newLocale);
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

    // Restore a non-English locale from a previous visit. Guarded module-side
    // because useLanguage() is called from many islands and this must run once.
    if (!bootApplied) {
      bootApplied = true;
      try {
        const saved = localStorage.getItem("elitempire_locale");
        if (saved && saved !== "en") applyGoogleTranslate(saved);
      } catch (e) {}
    }

    return () => window.removeEventListener("elitempire_locale_change", handleLocaleSync);
  }, []);

  if (context && context.setLocale !== defaultContextValue.setLocale) {
    return context;
  }

  // Island fallback when rendered independently — in practice the live path,
  // since LanguageProvider is not mounted.
  const setLocale = (newLocale: string) => {
    try {
      localStorage.setItem("elitempire_locale", newLocale);
      window.dispatchEvent(new CustomEvent("elitempire_locale_change", { detail: newLocale }));
    } catch (e) {}
    if (newLocale !== "en" || gtReady) applyGoogleTranslate(newLocale);
  };

  return {
    locale: localLocale,
    setLocale,
    t: (path: string, fallback?: string) => defaultTranslate(path, fallback, localLocale),
    availableLocales: locales,
  };
}
