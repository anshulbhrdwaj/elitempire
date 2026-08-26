"use client";

// CTA — full-bleed dark section with animated gold orb.
// Last section. ONE primary CTA: "Start a Project" (matching hero intent).
// Full-viewport, no card, giant headline centered (editorial manifesto exception — ok for CTA sections).

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function CTASection() {
  const reduce = useReducedMotion();
  const { t } = useLanguage();

  return (
    <section
      className="relative min-h-[75vh] py-20 sm:py-28 flex items-center justify-center overflow-hidden border-t border-[var(--border)]"
      aria-label="Get started CTA"
    >
      {/* Dark background */}
      <div className="absolute inset-0 bg-[var(--surface)]" />

      {/* Animated orb */}
      {!reduce && (
        <div
          className="absolute left-1/2 top-1/2 w-[80vw] max-w-[700px] aspect-square rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(200,169,126,0.09) 0%, rgba(200,169,126,0.03) 40%, transparent 70%)",
            animation: "orb-pulse 7s ease-in-out infinite",
            transform: "translate(-50%, -50%)",
            transformOrigin: "50% 50%",
            filter: "blur(12px)",
          }}
        />
      )}

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50 pointer-events-none" />

      {/* Accent line — top */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent 5%, var(--accent) 50%, transparent 95%)", opacity: 0.3 }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 md:px-10 max-w-[900px]">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-label text-[var(--accent)] tracking-[0.22em] mb-10"
        >
          ELITEMPIRE STUDIO
        </motion.span>

        {/* Giant headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-display-2xl mb-8"
        >
          Let&apos;s build{" "}
          <span className="text-accent">together.</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-body-lg max-w-[42ch] mx-auto mb-14"
        >
          You have a problem that needs solving. We write the code that solves it.
        </motion.p>

        {/* ONE CTA — same intent as hero: "Start a Project" */}
        <motion.a
          href="/contact"
          className="btn-filled text-[12px] px-10 py-4"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Start a Project
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.a>

        {/* Studio trust guarantees */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 mt-12 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-muted)]"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            48hr Scoping Turnaround
          </span>
          <span className="hidden sm:inline text-[var(--border)]">•</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            Direct Engineer Access
          </span>
          <span className="hidden sm:inline text-[var(--border)]">•</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            Fixed-Price Milestones
          </span>
        </motion.div>
      </div>
    </section>
  );
}
