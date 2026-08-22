"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const faqs = [
  {
    q: "Do you work with early-stage startups?",
    a: "Yes — if you're serious. We've taken ideas from a napkin sketch to a live product with paying users. What matters is clarity of vision and a real problem to solve, not an existing codebase.",
  },
  {
    q: "How much does it cost?",
    a: "MVPs start from $5,000. Full SaaS platforms range from $15,000–$60,000 depending on scope. We price by milestone, not by the hour — you always know exactly what you're getting and when.",
  },
  {
    q: "How fast can you ship?",
    a: "Most MVPs: 3–8 weeks. Full product builds: 8–14 weeks. We work in 1-week sprint cycles with continuous staging deployments — you see real progress every single week.",
  },
  {
    q: "Who owns the code?",
    a: "You do. 100%. Every line of code, every design file, every database schema. Full repository and deployment access transferred on final milestone.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We work with founders across the US, UK, Canada, Australia, UAE, Germany, and Singapore. Async-first workflow with overlap hours available for real-time calls.",
  },
];

export default function FAQSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6 md:px-10 border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-amber)] mb-4 block"
          >
            — COMMON QUESTIONS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-display-md"
          >
            Honest answers,{" "}
            <span className="text-accent">no fluff.</span>
          </motion.h2>
        </div>

        {/* Editorial Q&A layout */}
        <div className="space-y-0 border border-[var(--border)] rounded-[var(--radius-xl)] overflow-hidden">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-0 ${
                i < faqs.length - 1 ? "border-b border-[var(--border)]" : ""
              } group hover:bg-[var(--surface-elevated)] transition-colors duration-400`}
            >
              {/* Question — left */}
              <div className="px-8 py-8 md:border-r border-[var(--border)] flex items-start gap-4">
                <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--accent-amber)] uppercase tracking-[0.15em] mt-1.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-[family-name:var(--font-display)] font-bold text-[16px] md:text-[18px] text-[var(--text-primary)] leading-[1.3]">
                  {faq.q}
                </p>
              </div>

              {/* Answer — right */}
              <div className="px-8 py-8 flex items-start">
                <p className="text-body text-[14px] text-[var(--text-muted)] leading-[1.7]">
                  {faq.a}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Still have questions? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 text-center"
        >
          <p className="text-body text-[var(--text-muted)] mb-4">
            Still have questions?
          </p>
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] text-[var(--accent-amber)] hover:opacity-80 transition-opacity"
          >
            Ask us directly
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 6H11M11 6L7 2M11 6L7 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
