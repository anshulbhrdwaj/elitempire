"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/context/LanguageContext";
import { locales } from "@/i18n/translations";
import { motion, AnimatePresence } from "framer-motion";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentLang = locales.find(
    (l) => l.code.toLowerCase() === locale.toLowerCase()
  ) || {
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

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSelectLanguage = (code: string) => {
    setLocale(code);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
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
          className="opacity-60"
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Global Clean Portal Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <div className="fixed inset-0 z-[99900] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsOpen(false)}
                  className="absolute inset-0 bg-black/80 backdrop-blur-md"
                />

                {/* Modal Window */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.2, ease: [0.76, 0, 0.24, 1] }}
                  className="relative w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] backdrop-blur-2xl shadow-2xl p-5 md:p-6 flex flex-col max-h-[85vh] z-10"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--border)] mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">🌐</span>
                      <div>
                        <h3 className="text-sm font-[family-name:var(--font-mono)] uppercase tracking-wider text-[var(--accent-amber)] font-bold">
                          Select Language
                        </h3>
                        <p className="text-[11px] text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                          100+ World Languages Supported
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="w-8 h-8 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center transition-colors"
                      aria-label="Close language selector"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="mb-4 relative">
                    <input
                      type="text"
                      placeholder="Search language (e.g. Hindi, Spanish, French)..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-3 text-xs text-[var(--text-primary)] placeholder-[var(--text-dim)] outline-none focus:border-[var(--accent-amber)] transition-colors duration-200"
                      autoFocus
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[var(--text-dim)] hover:text-[var(--text-primary)]"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Language Grid / List */}
                  <div className="overflow-y-auto max-h-[55vh] md:max-h-[380px] space-y-1 pr-1.5 scrollbar-thin">
                    {filteredLocales.length > 0 ? (
                      filteredLocales.map((item) => {
                        const isSelected =
                          locale.toLowerCase() === item.code.toLowerCase();
                        return (
                          <button
                            key={item.code}
                            type="button"
                            onClick={() => handleSelectLanguage(item.code)}
                            className={`w-full flex items-center justify-between px-4 py-3 text-xs rounded-xl transition-all duration-200 ${
                              isSelected
                                ? "bg-[var(--accent-amber)]/20 text-[var(--accent-amber)] font-semibold border border-[var(--accent-amber)]/40 shadow-sm"
                                : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)] border border-transparent"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{item.flag}</span>
                              <div className="text-left">
                                <div className="font-medium text-xs text-[var(--text-primary)] leading-tight mb-0.5">
                                  {item.nativeName}
                                </div>
                                <div className="text-[10px] text-[var(--text-dim)] leading-tight">
                                  {item.name} ({item.code})
                                </div>
                              </div>
                            </div>

                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-[var(--accent-amber)] text-black flex items-center justify-center font-bold text-[10px]">
                                ✓
                              </div>
                            )}
                          </button>
                        );
                      })
                    ) : (
                      <div className="px-4 py-10 text-center text-xs text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                        No language matches &quot;{searchTerm}&quot;
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
