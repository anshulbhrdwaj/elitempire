"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const problems = [
  "Your last dev team shipped late.",
  "You got billed hourly with no end in sight.",
  "They disappeared after handoff.",
  "The code? You don't own it.",
];

const solutions = [
  "We ship in 1-week visible sprint cycles.",
  "Fixed milestone pricing. You know the number upfront.",
  "We're here through launch, scaling, and beyond.",
  "100% IP transfer. Every line. Your repository.",
];

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="relative py-24 md:py-36 px-6 md:px-10 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Divider line */}
      <div className="absolute top-0 left-6 right-6 md:left-10 md:right-10 h-px bg-[var(--border)]" />

      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Left — Problem */}
          <div className="md:col-span-5">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-label text-[#ff6b6b]/80 mb-6 block"
            >
              — THE PROBLEM
            </motion.span>

            <div className="space-y-4">
              {problems.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 w-3 h-3 rounded-full border border-[#ff6b6b]/40 bg-[#ff6b6b]/10 shrink-0" />
                  <p
                    className="font-[family-name:var(--font-display)] text-[var(--text-muted)] leading-[1.3]"
                    style={{ fontSize: "clamp(17px, 2vw, 22px)" }}
                  >
                    {p}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Center divider */}
          <div className="hidden md:flex md:col-span-2 justify-center">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              className="w-px bg-gradient-to-b from-transparent via-[var(--border)] to-transparent origin-top h-full max-h-72"
            />
          </div>

          {/* Right — Solution */}
          <div className="md:col-span-5">
            <motion.span
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-label text-[var(--accent-amber)] mb-6 block"
            >
              — THE ELITEMPIRE DIFFERENCE
            </motion.span>

            <div className="space-y-4">
              {solutions.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-[5px] shrink-0 text-[var(--accent-amber)]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2 7L5.5 10.5L12 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p
                    className="font-[family-name:var(--font-display)] font-semibold text-[var(--text-primary)] leading-[1.3]"
                    style={{ fontSize: "clamp(17px, 2vw, 22px)" }}
                  >
                    {s}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom pull quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-16 md:mt-20  pt-10 text-center"
        >
          <p
            className="font-[family-name:var(--font-accent-display)] text-[var(--accent-amber)] italic mx-auto"
            style={{ fontSize: "clamp(22px, 3.5vw, 44px)", maxWidth: "700px" }}
          >
            "Your website should sell before you ever get on the call."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
