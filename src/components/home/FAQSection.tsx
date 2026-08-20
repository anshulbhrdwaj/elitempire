"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQItem[] = [
  {
    category: "Services & Scope",
    question: "What kind of web applications and software does Elitempire build?",
    answer:
      "We design and build high-performance web applications, multi-tenant SaaS platforms, enterprise portals, workflow automation tools, and mobile applications. Our focus is on scalable architectures, real-time interactivity, high conversion rates, and pixel-perfect design systems that grow with your business.",
  },
  {
    category: "Pricing & Budget",
    question: "How much does custom web development cost, and how do you structure pricing?",
    answer:
      "Every project is customized to your scope, technical complexity, and scale. We offer transparent, milestone-based fixed pricing for MVPs and full product builds, as well as dedicated sprint engagements for ongoing development. Our budget tiers typically start from $5,000 for focused applications and scale upward for enterprise-grade SaaS platforms.",
  },
  {
    category: "Timeline & Delivery",
    question: "What is your typical turnaround time for an MVP or custom web application?",
    answer:
      "Most MVPs and core web applications are engineered and shipped within 3 to 8 weeks. Comprehensive enterprise software and complex SaaS products typically take 8 to 14 weeks. We work in rapid 1-2 week iterative sprints with continuous staging deployments so you see live progress every week.",
  },
  {
    category: "Technology Stack",
    question: "What technology stack and frameworks do you specialize in?",
    answer:
      "We specialize in modern, battle-tested technologies including React, Next.js, Astro, TypeScript, Node.js, PostgreSQL, Supabase, Tailwind CSS, Redis, and Cloud Infrastructure (Vercel, AWS, Cloudflare). We pick the exact stack that guarantees maximum speed, SEO performance, security, and long-term maintainability for your specific product.",
  },
  {
    category: "Process & Ownership",
    question: "Do you handle UI/UX design, development, and deployment end-to-end?",
    answer:
      "Yes. We are a full-cycle studio. Ria leads the UI/UX design, product strategy, and user experience, while Umang leads system architecture, full-stack engineering, and cloud deployment. You get a unified team with zero communication loss between design and code.",
  },
  {
    category: "IP & Code Ownership",
    question: "Who owns the source code and intellectual property after completion?",
    answer:
      "You own 100% of all intellectual property, source code, design files, database schemas, and digital assets upon project completion. We transfer complete repository access, deployment credentials, and comprehensive technical documentation.",
  },
  {
    category: "Client Location",
    question: "Do you work with international clients across different time zones?",
    answer:
      "Yes, we collaborate with founders, startups, and enterprises globally across the United States, United Kingdom, Canada, Australia, Europe, UAE, and India. We provide flexible overlap hours, asynchronous video walkthroughs, and real-time communication via Slack and WhatsApp.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <section ref={ref} className="py-24 md:py-32 px-4 sm:px-6 md:px-10 border-t border-[var(--border)] bg-[var(--surface)]/30">
      {/* Schema.org FAQPage structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column: Heading & CTA */}
          <div className="lg:w-5/12">
            <div className="lg:sticky lg:top-32">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="text-label text-[var(--accent-amber)] mb-4 block"
              >
                — FREQUENTLY ASKED QUESTIONS
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-display-md mb-6 leading-tight"
              >
                Everything you need to know about{" "}
                <span className="text-accent">working with us.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-body text-[14px] md:text-[15px] mb-8"
              >
                Have a unique requirement or want a custom timeline? We're always open to direct conversations.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]"
              >
                <h3 className="font-[family-name:var(--font-display)] font-semibold text-[16px] text-[var(--text-primary)] mb-2">
                  Have a project in mind?
                </h3>
                <p className="text-body text-[13px] mb-4">
                  Schedule a quick discovery consultation or get a project estimate within 24 hours.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--accent-amber)] hover:underline"
                >
                  Start a Project Inquiry →
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:w-7/12 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-[var(--accent-amber)]/40 bg-[var(--surface-elevated)] shadow-lg shadow-black/20"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-[family-name:var(--font-display)] font-medium text-[16px] sm:text-[18px] text-[var(--text-primary)] leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] transition-transform duration-300 ${
                        isOpen ? "rotate-45 border-[var(--accent-amber)] text-[var(--accent-amber)]" : ""
                      }`}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                      >
                        <div className="px-6 sm:px-8 pb-6 pt-1 border-t border-[var(--border)]/40">
                          <p className="text-body text-[14px] sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
                            {faq.answer}
                          </p>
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
