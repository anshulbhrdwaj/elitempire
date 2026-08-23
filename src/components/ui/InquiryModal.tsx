"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import ContactForm from "@/components/contact/ContactForm";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  // Keyboard close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Project Inquiry"
            className="fixed inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 top-[5vh] md:top-[8vh] z-[101] w-full md:w-[700px] max-h-[90vh] overflow-y-auto rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xl shadow-black/60"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 py-5 border-b border-[var(--border)] bg-[var(--surface-elevated)]/90 backdrop-blur-sm">
              <div>
                <p className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.2em] text-[var(--accent-amber)]">
                  — PROJECT INQUIRY
                </p>
                <h2 className="font-[family-name:var(--font-display)] font-bold text-[20px] text-[var(--text-primary)] mt-0.5">
                  Tell us about your project
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center hover:border-[var(--text-muted)] transition-colors duration-300"
                aria-label="Close inquiry form"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Form body */}
            <div className="px-6 md:px-10 py-8">
              {/* Contact options */}
              <div className="mb-8 p-4 rounded-xl bg-[var(--accent-amber)]/10 border border-[var(--accent-amber)]/25 flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--accent-amber)] font-semibold block mb-0.5">
                    Prefer real-time chat?
                  </span>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    Connect with the founders directly on WhatsApp.
                  </span>
                </div>
                <a
                  href="https://wa.me/919257507337?text=Hello%20Elitempire!%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full bg-[var(--accent-amber)] text-[var(--bg)] font-bold hover:brightness-110 transition-all duration-300 shadow-md shadow-[var(--accent-amber)]/20"
                >
                  WhatsApp ↗
                </a>
              </div>

              <ContactForm />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
