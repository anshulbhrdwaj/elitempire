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
      className="relative py-24 md:py-36 px-4 sm:px-6 md:px-10 border-t border-[var(--border)] overflow-hidden bg-[var(--bg)]"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(153, 121, 80, 0.09) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 grid-pattern opacity-15" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="mb-14 md:mb-20 text-center max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-amber)] mb-4 block"
          >
            — START A PROJECT INQUIRY
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-display-lg mb-6 leading-tight"
          >
            Tell us what&apos;s{" "}
            <span className="text-accent">broken.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-body-lg text-[var(--text-muted)] max-w-xl mx-auto"
          >
            Whether it's an MVP you need in 6 weeks, a spreadsheet you've outgrown, a Figma file nobody will build, or a SaaS product you've been delaying — describe the problem. We'll tell you exactly how we solve it.
          </motion.p>
        </div>

        {/* Two Columns: Contact Details on Left, Interactive Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Founder Contacts & Trust Badges */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="p-8 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-sm space-y-6">
              <div>
                <span className="text-label text-[var(--accent-amber)] text-[10px] block mb-1">
                  DIRECT FOUNDER COMMUNICATION
                </span>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-[22px] text-[var(--text-primary)]">
                  Anshul Bhardwaj & Ria Sekhri
                </h3>
                <p className="text-body text-[13px] text-[var(--text-muted)] mt-1">
                  Full-Stack Architecture & UI/UX Product Engineering Studio
                </p>
              </div>

              {/* Instant WhatsApp */}
              <div className="p-4 rounded-xl bg-[var(--accent-amber)]/10 border border-[var(--accent-amber)]/25">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse-glow" />
                  <span className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] text-[var(--accent-amber)] font-semibold">
                    Instant WhatsApp Connect
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mb-3">
                  Need an urgent estimate or prefer real-time chat? Connect with us directly:
                </p>
                <a
                  href="https://wa.me/919257507337?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20discuss%20a%20project%20inquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full bg-[var(--accent-amber)] text-[var(--bg)] font-bold hover:brightness-110 transition-all duration-300 shadow-md shadow-[var(--accent-amber)]/20"
                >
                  Chat on WhatsApp (+91 9257507337)
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border)]/60">
                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
                    EMAIL
                  </span>
                  <a
                    href="mailto:elitempire.in@gmail.com"
                    className="text-[14px] font-[family-name:var(--font-mono)] text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                  >
                    elitempire.in@gmail.com
                  </a>
                </div>

                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
                    RESPONSE TIME
                  </span>
                  <p className="text-[14px] font-[family-name:var(--font-mono)] text-[var(--accent-amber)] font-medium">
                    Within 24 Hours
                  </p>
                </div>

                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
                    STUDIO LOCATIONS
                  </span>
                  <p className="text-[13px] text-[var(--text-muted)]">
                    Jaipur · Delhi NCR · Bengaluru
                  </p>
                </div>

                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
                    AVAILABILITY
                  </span>
                  <p className="text-[13px] text-[var(--text-muted)]">
                    Worldwide (US, UK, EU, UAE, India)
                  </p>
                </div>
              </div>

              {/* Guarantees */}
              <div className="pt-3 border-t border-[var(--border)]/60 space-y-2 text-[12px] text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--accent-amber)]">✓</span> 100% IP & Source Code Ownership
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--accent-amber)]">✓</span> Fixed Milestone-Based Pricing
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--accent-amber)]">✓</span> Continuous Staging Deployments
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Live Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7 p-6 sm:p-10 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xl shadow-black/40"
          >
            <div className="mb-6">
              <h3 className="font-[family-name:var(--font-display)] font-bold text-[22px] sm:text-[24px] text-[var(--text-primary)]">
                Describe the problem
              </h3>
              <p className="text-body text-[13px] text-[var(--text-muted)] mt-1">
                No sales calls. No NDAs before the first reply. Just tell us what&apos;s blocking you — we respond within 24 hours with a concrete plan.
              </p>
            </div>

            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
