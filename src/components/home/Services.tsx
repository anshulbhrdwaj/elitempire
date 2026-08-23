"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const problems = [
  {
    quote: "Our company needs an MVP.",
    solution: "We scope, design, and ship production-ready MVPs in 4–8 weeks. No agency bloat. You talk directly to the engineers building it.",
    outcome: "MVP shipped. Investors impressed.",
    tags: ["Web App", "SaaS MVP", "Rapid Delivery"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    quote: "Our internal process is completely manual.",
    solution: "We build internal tools, workflow automation systems, and dashboards that eliminate repetitive human work — saving real hours every week.",
    outcome: "Hours saved. Errors eliminated.",
    tags: ["Internal Tools", "Automation", "Dashboards"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    quote: "We need to replace this horrible spreadsheet.",
    solution: "We replace brittle spreadsheets with purpose-built software: relational databases, role-based access, real-time data, and exports that actually work.",
    outcome: "One source of truth. Always.",
    tags: ["Data Systems", "PostgreSQL", "Admin Portals"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M3 15h18M9 3v18" />
      </svg>
    ),
  },
  {
    quote: "We have a Figma design but nobody to build it.",
    solution: "Send us the file. We turn pixel-perfect Figma into pixel-perfect code — responsive, animated, and live — without losing a single design decision.",
    outcome: "Your design. Exactly as intended.",
    tags: ["Figma to Code", "React", "UI Engineering"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
        <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
        <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
        <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 0 1-7 0z" />
        <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
      </svg>
    ),
  },
  {
    quote: "Our existing development team is overloaded.",
    solution: "We embed as your senior engineering partner. We pick up exactly where your team can't, with zero ramp-up drama and clean handoffs.",
    outcome: "Backlog cleared. Team unblocked.",
    tags: ["Staff Augmentation", "Full-Stack", "TypeScript"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    quote: "We need a SaaS product built.",
    solution: "Multi-tenant architecture, subscription billing, user auth, role permissions, analytics, and a dashboard — engineered from day one to scale to thousands of users.",
    outcome: "SaaS live. Revenue flowing.",
    tags: ["SaaS Platform", "Stripe", "Multi-tenant"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section ref={ref} className="py-20 md:py-28 px-4 sm:px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-amber)] mb-4 block"
          >
            — WE HEARD YOU
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-display-md max-w-3xl"
          >
            Sound familiar?{" "}
            <span className="text-accent">We fix this.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-body text-[var(--text-muted)] mt-4 max-w-xl"
          >
            Every project we've ever taken started with one of these six sentences. If you've said any of them, you're in the right place.
          </motion.p>
        </div>

        {/* Problem cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.quote}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.08,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <div className="group relative h-full bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] p-6 md:p-7 flex flex-col gap-5 overflow-hidden hover:border-[var(--accent-amber)]/30 transition-all duration-500">
                {/* Inset shadow */}
                <div
                  className="absolute inset-0 rounded-[var(--radius-xl)] pointer-events-none"
                  style={{ boxShadow: "inset 0 2px 20px rgba(0,0,0,0.3), inset 0 -1px 0 rgba(255,255,255,0.02)" }}
                />
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-[var(--radius-xl)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(153, 121, 80, 0.08) 0%, transparent 60%)" }}
                />

                <div className="relative z-10 flex flex-col gap-5 h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[var(--accent-amber-dim)] text-[var(--accent-amber)] group-hover:bg-[var(--accent-amber)] group-hover:text-[var(--bg)] transition-all duration-300 shrink-0">
                    {problem.icon}
                  </div>

                  {/* The quote — the pain point */}
                  <div className="border-l-2 border-[var(--accent-amber)]/40 pl-4">
                    <p className="font-[family-name:var(--font-display)] text-[17px] md:text-[18px] font-semibold text-[var(--text-primary)] leading-snug italic">
                      &ldquo;{problem.quote}&rdquo;
                    </p>
                  </div>

                  {/* The answer */}
                  <p className="text-body text-[13px] md:text-[14px] text-[var(--text-muted)] leading-relaxed flex-1">
                    {problem.solution}
                  </p>

                  {/* Outcome pill */}
                  <div className="flex items-center gap-2 mt-auto">
                    <span className="text-[var(--accent-amber)] text-[12px]">→</span>
                    <span className="text-[12px] font-[family-name:var(--font-mono)] text-[var(--accent-amber)] font-medium tracking-wide">
                      {problem.outcome}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]/60">
                    {problem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] md:text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] px-3 py-1.5 rounded-full bg-[var(--bg)] border border-[var(--border)] text-[var(--text-dim)] group-hover:text-[var(--text-muted)] group-hover:border-[var(--accent-amber)]/20 transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
