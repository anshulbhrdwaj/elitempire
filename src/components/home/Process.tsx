"use client";

// ── Ultra-Premium Circular Orbital Process System ──
// High-end circular orbital phase diagram featuring 4 interactive orbital nodes, 
// animated glowing orbit ring, central showcase card, and Canterbury italic typography.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { THEME_GRADIENTS } from "@/lib/theme";

const PHASES = [
  {
    number: "01",
    phase: "Discovery",
    title: "We map the problem before writing code",
    body: "Structured discovery sessions to define user goals, system constraints, and technical architecture. Zero guesswork.",
    deliverables: ["Technical spec", "User flow map", "Sprint roadmap"],
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8M8 12h8" strokeLinecap="round" />
      </svg>
    ),
    position: "top",
  },
  {
    number: "02",
    phase: "Design",
    title: "Every pixel earns its place in the system",
    body: "From wireframes to high-fidelity Figma UI systems. Every screen is validated against user goals before engineering begins.",
    deliverables: ["Figma UI System", "Component library", "Design tokens"],
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    position: "right",
  },
  {
    number: "03",
    phase: "Build",
    title: "Clean code, weekly builds, zero tech debt",
    body: "We build in public with weekly staging builds. Typed, tested, and documented TypeScript codebases built for high performance.",
    deliverables: ["Weekly builds", "Clean codebase", "Staging deploy"],
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    position: "bottom",
  },
  {
    number: "04",
    phase: "Launch",
    title: "Live on time with 30-day post-launch support",
    body: "Production edge deployment, real-time health monitoring, and a 30-day post-launch window to guarantee total stability.",
    deliverables: ["Production deploy", "Edge analytics", "30-day support"],
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    position: "left",
  },
];

export default function Process() {
  const [activePhase, setActivePhase] = useState(0);

  const handleNext = () => setActivePhase((prev) => (prev + 1) % PHASES.length);
  const handlePrev = () => setActivePhase((prev) => (prev - 1 + PHASES.length) % PHASES.length);

  return (
    <section className="section-pad bg-[var(--bg)] relative overflow-hidden select-none" aria-label="Our process">
      {/* Background ambient radial burgundy glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none opacity-30 blur-[140px]"
        style={{
          background: THEME_GRADIENTS.processAmbientGlow,
        }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-16 pb-6 sm:pb-8 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] sm:text-[10px] font-mono">
                METHODOLOGY // CIRCULAR PIPELINE
              </span>
            </div>
            <h2 className="text-display-lg leading-[0.95]">
              How we <span className="text-accent font-[family-name:var(--font-canterbury)] font-normal italic">Work.</span>
            </h2>
          </div>

          {/* Step Counter Controls (Desktop Header) */}
          <div className="hidden md:flex items-center gap-4 self-end">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-muted)]">
              <span className="text-[var(--accent)] font-bold text-[14px]">
                {String(activePhase + 1).padStart(2, "0")}
              </span>
              <span className="text-[var(--text-dim)]">/</span>
              <span>04</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous phase"
                className="w-10 h-10 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-primary)] hover:text-[var(--accent)] flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M11.5 7H2.5M2.5 7L7 2.5M2.5 7L7 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={handleNext}
                aria-label="Next phase"
                className="w-10 h-10 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-primary)] hover:text-[var(--accent)] flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7H11.5M11.5 7L7 2.5M11.5 7L7 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Grand Circular Stage Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Circular Orbital Diagram Showcase (6 cols) */}
          <div className="lg:col-span-6 flex justify-center py-4 sm:py-6">
            <div className="relative w-[280px] h-[280px] xs:w-[340px] xs:h-[340px] sm:w-[420px] sm:h-[420px] flex items-center justify-center">
              
              {/* Outer Circular Orbit Ring Boundary */}
              <div className="absolute inset-0 rounded-full border border-[var(--border)]/70 shadow-[0_0_50px_rgba(230,74,110,0.08)]" />
              
              {/* Animated Dashed Orbit SVG Ring */}
              <svg className="absolute inset-0 w-full h-full animate-[spin_60s_linear_infinite] opacity-40 pointer-events-none" viewBox="0 0 400 400">
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                />
              </svg>

              {/* Inner Concentric Glow Ring */}
              <div className="absolute inset-8 sm:inset-10 rounded-full border border-[var(--border-accent)]/20 bg-[var(--surface-elevated)]/40 backdrop-blur-xl pointer-events-none" />

              {/* Central Core Dial Badge */}
              <div className="absolute inset-[75px] xs:inset-[95px] sm:inset-[120px] rounded-full bg-[var(--surface-card)] border border-[var(--border-accent)]/60 flex flex-col items-center justify-center p-3 sm:p-4 text-center shadow-2xl z-20">
                <span className="text-[10px] sm:text-[11px] font-[family-name:var(--font-mono)] font-bold text-[var(--accent)] tracking-widest uppercase">
                  PHASE 0{activePhase + 1}
                </span>
                <span className="font-[family-name:var(--font-display)] font-bold text-sm xs:text-base sm:text-lg text-[var(--text-primary)] leading-none mt-1">
                  {PHASES[activePhase].phase}
                </span>
                <span className="text-[8px] sm:text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] uppercase tracking-wider mt-1 sm:mt-1.5">
                  ACTIVE STAGE
                </span>
              </div>

              {/* 4 Circular Orbital Node Badges */}
              {PHASES.map((p, idx) => {
                const isActive = activePhase === idx;

                // Position styling for 4 orbital nodes at 12, 3, 6, 9 o'clock
                const positionClasses = [
                  "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2", // 01 Discovery (Top)
                  "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",  // 02 Design (Right)
                  "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", // 03 Build (Bottom)
                  "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",  // 04 Launch (Left)
                ];

                return (
                  <button
                    key={p.number}
                    onClick={() => setActivePhase(idx)}
                    className={`absolute z-30 flex items-center justify-center rounded-full transition-all duration-500 cursor-pointer ${
                      positionClasses[idx]
                    } ${
                      isActive
                        ? "w-14 h-14 xs:w-16 xs:h-16 sm:w-20 sm:h-20 bg-[var(--surface-elevated)] border-2 border-[var(--border-accent)] text-[var(--accent)] shadow-[0_0_35px_rgba(230,74,110,0.4)] scale-110"
                        : "w-12 h-12 xs:w-13 xs:h-13 sm:w-16 sm:h-16 bg-[var(--surface)]/90 border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border)] hover:scale-105"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-0.5">
                      <span className={`text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] font-bold ${isActive ? "text-[var(--accent)]" : "text-[var(--text-dim)]"}`}>
                        {p.number}
                      </span>
                      <div className="scale-85 xs:scale-90 sm:scale-100">{p.icon}</div>
                    </div>

                    {/* Active Pulse Wave Ring */}
                    {isActive && (
                      <span className="absolute inset-0 rounded-full border border-[var(--border-accent)] animate-ping opacity-30 pointer-events-none" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Animated Active Phase Details Card (6 cols) */}
          <div className="lg:col-span-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-5 sm:gap-6 p-6 sm:p-10 rounded-[28px] sm:rounded-[36px] bg-[var(--surface-elevated)] border border-[var(--border-accent)]/60 shadow-2xl relative overflow-hidden"
              >
                {/* Background Giant Monospaced Watermark */}
                <div className="absolute -top-6 -right-4 font-[family-name:var(--font-display)] font-extrabold text-[clamp(90px,16vw,180px)] text-[var(--border)]/25 pointer-events-none select-none -z-0 leading-none">
                  {PHASES[activePhase].number}
                </div>

                <div className="relative z-10 flex flex-col gap-4">
                  {/* Meta Badge */}
                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1 rounded-full bg-[var(--accent)]/15 border border-[var(--border-accent)] text-[10px] font-[family-name:var(--font-mono)] font-bold text-[var(--accent)] uppercase tracking-wider">
                      PHASE {PHASES[activePhase].number} // {PHASES[activePhase].phase}
                    </span>
                    <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] uppercase tracking-wider">
                      EST. 1 - 2 WEEKS
                    </span>
                  </div>

                  {/* Headline & Body */}
                  <h3 className="font-[family-name:var(--font-display)] font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] leading-[1.08] tracking-tight">
                    {PHASES[activePhase].title}
                  </h3>

                  <p className="text-body text-[14px] sm:text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-[46ch]">
                    {PHASES[activePhase].body}
                  </p>

                  {/* Deliverables Bento Pills */}
                  <div className="pt-3 border-t border-[var(--border)]/80 mt-2">
                    <span className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-widest text-[var(--accent)] font-bold block mb-3">
                      Phase Deliverables
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {PHASES[activePhase].deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] sm:text-[12px] font-[family-name:var(--font-mono)] text-[var(--text-primary)]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Phase Selector Dots Indicator */}
                  <div className="flex items-center gap-2 pt-4">
                    {PHASES.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActivePhase(idx)}
                        aria-label={`Jump to phase ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          activePhase === idx
                            ? "w-8 bg-[var(--accent)]"
                            : "w-2 bg-[var(--text-dim)] hover:bg-[var(--text-muted)]"
                        }`}
                      />
                    ))}
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Navigation Controls (Placed directly under the card) */}
            <div className="flex md:hidden items-center justify-between gap-4 mt-6 pt-4 border-t border-[var(--border)]">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-muted)]">
                <span className="text-[var(--accent)] font-bold text-[14px]">
                  {String(activePhase + 1).padStart(2, "0")}
                </span>
                <span className="text-[var(--text-dim)]">/</span>
                <span>04</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  aria-label="Previous phase"
                  className="w-12 h-12 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-primary)] hover:text-[var(--accent)] flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-lg"
                >
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M11.5 7H2.5M2.5 7L7 2.5M2.5 7L7 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next phase"
                  className="w-12 h-12 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--border-accent)] text-[var(--text-primary)] hover:text-[var(--accent)] flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-lg"
                >
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7H11.5M11.5 7L7 2.5M11.5 7L7 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Semantic SSR Index for Search Crawlers & Screen Readers */}
        <ol className="sr-only">
          {PHASES.map((p) => (
            <li key={p.number}>
              <h3>
                Phase {p.number}: {p.phase} — {p.title}
              </h3>
              <p>{p.body}</p>
              <ul>
                {p.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
