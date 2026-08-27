"use client";

// FAQ — hairline accordion layout family.
// No card containers. Just border-t hairlines. Airy.
// Distinct from Process accordion (different visual treatment and section purpose).

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const FAQS = [
  {
    q: "How long does a typical project take?",
    a: "Most MVPs ship in 4–8 weeks from kickoff to production. More complex SaaS platforms take 8–16 weeks. We give you a fixed timeline on day one and we hit it.",
  },
  {
    q: "Do you work on fixed price or time and materials?",
    a: "Both. We prefer fixed-scope, fixed-price for MVPs and defined projects. For ongoing retainers or evolving products, we work on a monthly engagement basis with clear sprint commitments.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes. Staff augmentation is one of our core services. We slot in as senior contributors, follow your existing processes, and hand off cleanly — no knowledge silos.",
  },
  {
    q: "What tech stack do you use?",
    a: "Primarily React, Next.js, TypeScript, Node.js, PostgreSQL, and Supabase. We pick the right tools for the job, not the trendiest ones. Our stack page has the full picture.",
  },
  {
    q: "Do you offer post-launch support?",
    a: "Every project includes a 30-day post-launch window where we fix any issues at no extra cost. After that, we offer monthly retainer support — or you can take the code and run.",
  },
  {
    q: "How do we get started?",
    a: "Fill in the contact form or book a 30-minute call. We'll scope the project within 48 hours and send a proposal. No obligation, no pressure.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section
      className="section-pad border-t border-[var(--border)]"
      aria-label="FAQ"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left: sticky heading */}
          <div className="lg:sticky lg:top-24">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-display-md mb-6"
            >
              Common{" "}
              <span className="text-accent">questions.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-body"
            >
              Everything you need to know before we start building.
            </motion.p>
          </div>

          {/* Right: hairline accordion */}
          <div className="flex flex-col">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="border-t border-[var(--border)] last:border-b"
                >
                  <button
                    className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`font-[family-name:var(--font-body)] text-[15px] sm:text-[16px] transition-colors duration-300 leading-snug tracking-[-0.01em] ${
                        isOpen ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 text-[var(--text-dim)] group-hover:text-[var(--accent)] transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1V13M1 7H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: reduce ? 0 : 0.25 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="text-body text-[14px] pb-8 max-w-[54ch] leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Semantic SSR Content for Search Engines & AI Crawlers */}
        <dl className="sr-only">
          {FAQS.map((faq) => (
            <div key={faq.q}>
              <dt>{faq.q}</dt>
              <dd>{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
