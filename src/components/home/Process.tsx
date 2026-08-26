"use client";

// Process accordion — vertical expand layout family.
// 4 phases. No eyebrow. Click/hover to expand.
// Distinct from all other section layouts on this page.

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const PHASES = [
  {
    number: "01",
    phase:  "Discovery",
    title:  "We map the problem before we write a line",
    body:   "We run a structured discovery session to understand your users, your constraints, and your definition of success. No assumptions, no premature scoping. We only build once we know what we're building and why.",
    deliverables: ["Technical spec", "User flow map", "Project timeline"],
  },
  {
    number: "02",
    phase:  "Design",
    title:  "Every pixel earns its place",
    body:   "From wireframes to high-fidelity Figma — we design systems that convert, not just impress. Every screen is validated against real user goals before a single component gets coded.",
    deliverables: ["UI System in Figma", "Component library", "Design tokens"],
  },
  {
    number: "03",
    phase:  "Build",
    title:  "Clean code, fast ships",
    body:   "We build in public — you see progress weekly. Typed, tested, documented code that your next developer can maintain without calling us. We optimize for performance from day one, not as an afterthought.",
    deliverables: ["Weekly builds", "Clean codebase", "Staging environment"],
  },
  {
    number: "04",
    phase:  "Launch",
    title:  "Live on time, every time",
    body:   "Deployment, monitoring, and a 30-day post-launch window where we fix anything that breaks. We don't disappear at launch — we make sure your product succeeds in the real world.",
    deliverables: ["Production deploy", "Analytics setup", "30-day support"],
  },
];

export default function Process() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section
      className="section-pad px-4 sm:px-6 md:px-10 border-t border-[var(--border)]"
      aria-label="Our process"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          {/* Left: sticky title */}
          <div className="lg:sticky lg:top-24">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-display-md mb-6"
            >
              How we{" "}
              <span className="text-accent">work.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-body max-w-[38ch]"
            >
              Four phases. No surprises. You're in the loop at every step.
            </motion.p>
          </div>

          {/* Right: accordion */}
          <div className="flex flex-col">
            {PHASES.map((phase, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={phase.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-t border-[var(--border)] last:border-b last:border-[var(--border)]"
                >
                  <button
                    className="w-full flex items-center justify-between gap-4 py-6 sm:py-8 text-left group"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="text-label text-[var(--text-dim)] text-[9px] shrink-0">
                        {phase.number}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-label text-[var(--accent)] text-[9px] mb-1">
                          {phase.phase}
                        </span>
                        <span className="font-[family-name:var(--font-body)] font-600 text-[clamp(16px,2vw,22px)] text-[var(--text-primary)] leading-tight tracking-[-0.015em] group-hover:text-[var(--text-primary)] transition-colors">
                          {phase.title}
                        </span>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="shrink-0 w-8 h-8 rounded-full border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent)]"
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: reduce ? 0 : 0.3 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-6 sm:pl-10">
                          <p className="text-body max-w-[52ch] mb-8">{phase.body}</p>
                          <div className="flex flex-wrap gap-2">
                            {phase.deliverables.map((d) => (
                              <span
                                key={d}
                                className="flex items-center gap-2 text-label text-[9px] text-[var(--accent)] px-3 py-1.5 rounded-full border border-[var(--border-accent)]"
                              >
                                <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                                  <circle cx="3" cy="3" r="2.5" fill="currentColor"/>
                                </svg>
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
