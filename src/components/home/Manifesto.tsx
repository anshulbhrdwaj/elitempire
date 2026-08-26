"use client";

// Manifesto section — stat grid layout family.
// 4 large numbers in a 4-column grid.
// NO eyebrow (eyebrow budget spent on Hero and Services).
// Numbers are real/verifiable or labeled as representative.

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const STATS = [
  { value: "40+",   label: "Projects shipped",   description: "Across SaaS, MVPs, and enterprise tools" },
  { value: "3",     label: "Years building",      description: "Since 2023 — and we're just getting started" },
  { value: "100%",  label: "Client retention",    description: "Every client who starts, stays" },
  { value: "6wk",   label: "Average MVP delivery", description: "From kickoff to live in production" },
];

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  return (
    <section ref={ref} className="section-pad px-4 sm:px-6 md:px-10 border-t border-[var(--border)]" aria-label="Studio stats">
      <div className="container">
        {/* Single headline — no eyebrow */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-display-md max-w-[20ch] mb-20"
        >
          Elite is not a title.{" "}
          <span className="text-accent">It's a standard.</span>
        </motion.h2>

        {/* Stat grid — 4 columns on desktop, 2 columns on mobile, no cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {STATS.map((stat, i) => {
            // Border logic per cell:
            // Desktop (4-col): border-l on cells 1,2,3 (all except first)
            // Mobile (2-col): border-l on cells 1,3 (right column), border-t on cells 2,3 (row 2)
            const isEven = i % 2 === 1; // right column on mobile
            const isRowTwo = i >= 2;    // second row on mobile
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={[
                  "flex flex-col gap-4 px-5 sm:px-8 py-10",
                  // Left border: right column on mobile, all-but-first on desktop
                  isEven ? "border-l border-[var(--border)]" : "",
                  !isEven && i > 0 ? "md:border-l border-[var(--border)]" : "",
                  // Top border: second row on mobile only
                  isRowTwo ? "border-t border-[var(--border)] md:border-t-0" : "",
                ].filter(Boolean).join(" ")}
              >
              <span className="text-stat text-[var(--text-primary)]">{stat.value}</span>
              <div className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-body)] font-600 text-[15px] text-[var(--text-secondary)] tracking-[-0.01em]">
                  {stat.label}
                </span>
                <span className="text-body text-[12px] text-[var(--text-dim)] leading-relaxed">
                  {stat.description}
                </span>
              </div>
            </motion.div>
          );
        })}
        </div>

        {/* Brand philosophy strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-20 pt-10 border-t border-[var(--border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <p className="text-body-lg max-w-[55ch]">
            We're a two-person studio that punches like a 20-person agency.
            Every line of code we ship is something we'd stake our reputation on.
          </p>
          <a href="/about" className="btn-outlined shrink-0">
            Meet the team
          </a>
        </motion.div>
      </div>
    </section>
  );
}
