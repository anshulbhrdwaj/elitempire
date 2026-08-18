"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 px-6 md:px-10 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(153, 121, 80, 0.10) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 grid-pattern opacity-10" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-amber)] mb-6 block"
        >
          — READY TO START?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-display-lg mb-6"
        >
          Let&apos;s build something{" "}
          <span className="text-accent">remarkable.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-body-lg max-w-lg mx-auto mb-10"
        >
          Whether you need a web app, mobile app, custom software, or SaaS platform — 
          we&apos;re ready. Book a free discovery call and let&apos;s talk.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton variant="filled" href="/contact" size="lg">
            Start a Project
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </MagneticButton>
          <MagneticButton variant="outlined" href="https://wa.me/919602669096?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20discuss%20a%20project." size="lg">
            Chat on WhatsApp
          </MagneticButton>
        </motion.div>

        {/* Trust micro-text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] mt-8 uppercase tracking-[0.1em]"
        >
          Free discovery call · No commitment · Response within 24 hours
        </motion.p>
      </div>
    </section>
  );
}
