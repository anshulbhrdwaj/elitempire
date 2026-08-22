"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ContactForm from "@/components/contact/ContactForm";

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="inquiry"
      ref={ref}
      className="relative py-24 md:py-36 px-4 sm:px-6 md:px-10 border-t border-[var(--border)] overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Ambient glow — brightens when crystal reaches CTA state */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(153, 121, 80, 0.12) 0%, transparent 65%)",
          }}
        />
        <div className="absolute inset-0 grid-pattern opacity-10" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Hero headline — the "climax" of the scroll story */}
        <div className="text-center mb-14 md:mb-20 max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-amber)] mb-5 block"
          >
            — START A PROJECT
          </motion.span>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "110%" }}
              animate={isInView ? { y: "0%" } : {}}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="font-[family-name:var(--font-display)] font-bold leading-[0.9] tracking-[-0.025em]"
              style={{ fontSize: "clamp(40px, 7.5vw, 110px)" }}
            >
              Let&apos;s build the thing
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={isInView ? { y: "0%" } : {}}
              transition={{ duration: 1.0, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
              className="font-[family-name:var(--font-accent-display)] font-normal italic text-[var(--accent-amber)] leading-[0.9]"
              style={{ fontSize: "clamp(40px, 7.5vw, 110px)" }}
            >
              people remember.
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-body-lg text-[var(--text-muted)] max-w-lg mx-auto mt-6"
          >
            Free discovery call. Proposal in 24 hours. No obligation. You own everything we build.
          </motion.p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — Trust block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="p-7 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] space-y-6">
              <div>
                <span className="text-label text-[var(--accent-amber)] text-[10px] block mb-1">
                  DIRECT FOUNDER COMMUNICATION
                </span>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-[22px] text-[var(--text-primary)]">
                  Ria Sekhri &amp; Anshul Bhardwaj
                </h3>
                <p className="text-body text-[13px] text-[var(--text-muted)] mt-1">
                  You talk to the people building your product — not an account manager.
                </p>
              </div>

              {/* WhatsApp */}
              <div className="p-4 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
                  <span className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] text-emerald-400 font-semibold">
                    Instant WhatsApp Connect
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mb-3">
                  Need an urgent estimate? Connect directly:
                </p>
                <a
                  href="https://wa.me/919257507337?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full bg-emerald-500 text-black font-bold hover:brightness-110 transition-all duration-300 shadow-md shadow-emerald-500/20"
                >
                  Chat on WhatsApp
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              {/* Quick info */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[var(--border)]/60">
                {[
                  { label: "EMAIL", val: "elitempire.in@gmail.com", href: "mailto:elitempire.in@gmail.com" },
                  { label: "RESPONSE", val: "Within 24 Hours", href: null },
                  { label: "BASED IN", val: "Jaipur · Delhi NCR", href: null },
                  { label: "SERVES", val: "US · UK · EU · UAE · India", href: null },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[13px] font-[family-name:var(--font-mono)] text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                      >
                        {item.val}
                      </a>
                    ) : (
                      <p className="text-[13px] font-[family-name:var(--font-mono)] text-[var(--text-primary)]">
                        {item.val}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Guarantees */}
              <div className="pt-3 border-t border-[var(--border)]/60 space-y-2 text-[12px] text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                {[
                  "100% IP & Source Code Ownership",
                  "Fixed Milestone-Based Pricing",
                  "Weekly Staging Deployments",
                  "No Lock-in. Cancel Anytime.",
                ].map((g) => (
                  <div key={g} className="flex items-center gap-2">
                    <span className="text-[var(--accent-amber)]">✓</span> {g}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="lg:col-span-7 p-6 sm:p-10 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xl shadow-black/50"
          >
            <div className="mb-6">
              <h3 className="font-[family-name:var(--font-display)] font-bold text-[22px] sm:text-[24px] text-[var(--text-primary)]">
                Project Inquiry
              </h3>
              <p className="text-body text-[13px] text-[var(--text-muted)] mt-1">
                Tell us about your project. We'll reply with a technical breakdown and timeline estimate within 24 hours.
              </p>
            </div>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
