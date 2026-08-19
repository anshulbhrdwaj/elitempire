"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { locales } from "@/i18n/translations";
import { motion, AnimatePresence } from "framer-motion";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = locales.find((l) => l.code === locale) || {
    code: locale.toUpperCase(),
    name: locale,
    nativeName: locale,
    flag: "🌐",
  };

  const filteredLocales = locales.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nativeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 hover:bg-[var(--surface-hover)] text-xs font-[family-name:var(--font-mono)] text-[var(--text-primary)] transition-all duration-300 backdrop-blur-md shadow-sm"
        aria-label="Select website language"
      >
        <span className="text-sm">{currentLang.flag}</span>
        <span className="font-semibold uppercase tracking-wider text-[11px]">
          {currentLang.code.split("-")[0]}
        </span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          className={`transition-transform duration-300 opacity-60 ${isOpen ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-60 rounded-xl border border-[var(--border)] bg-[#121216]/98 backdrop-blur-2xl shadow-2xl p-2 z-[100]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-[var(--border)] mb-2">
              <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[var(--accent-amber)] font-bold">
                🌐 World Languages
              </span>
              <span className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-dim)]">
                {locales.length}+ Languages
              </span>
            </div>

            {/* Search Input */}
            <div className="px-1 mb-2">
              <input
                type="text"
                placeholder="Search language..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#1c1c24] border border-[var(--border)] rounded-lg px-2.5 py-1.5 text-xs text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none focus:border-[var(--accent-amber)] transition-colors duration-200"
              />
            </div>

            {/* Language List */}
            <div className="max-h-60 overflow-y-auto space-y-0.5 pr-1 scrollbar-thin">
              {filteredLocales.length > 0 ? (
                filteredLocales.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLocale(item.code);
                      setIsOpen(false);
                      setSearchTerm("");
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-xs rounded-lg transition-colors duration-200 ${
                      locale === item.code
                        ? "bg-[var(--accent-amber)]/20 text-[var(--accent-amber)] font-semibold"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[#1a1a22]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{item.flag}</span>
                      <div className="text-left">
                        <div className="font-medium leading-none mb-0.5">{item.nativeName}</div>
                        <div className="text-[10px] text-[var(--text-dim)] leading-none">{item.name}</div>
                      </div>
                    </div>
                    {locale === item.code && (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                ))
              ) : (
                <div className="px-3 py-4 text-center text-xs text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                  No language matches &quot;{searchTerm}&quot;
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
