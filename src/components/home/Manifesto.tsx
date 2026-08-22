"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import NumberCounter from "@/components/ui/NumberCounter";

const manifestoLines = [
  { text: "Software should", accent: false },
  { text: "outlast the team", accent: false },
  { text: "that built it.", accent: false },
];

const credo = [
  { text: "We design for the next" },
  { text: "three years," },
];

const credoAccent = "not the next sprint.";

const stats = [
  { value: 47, suffix: "+", label: "Projects Shipped" },
  { value: 12, suffix: "+", label: "Countries Served" },
  { value: 3.2, suffix: "M+", label: "Users Reached" },
  { value: 98, suffix: "%", label: "On-Time Delivery" },
];

export default function Manifesto() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-15%" });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-52 px-6 md:px-10 border-t border-[var(--border)] overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(153,121,80,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Label */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-amber)] mb-10 block text-center"
        >
          — OUR CREDO
        </motion.span>

        {/* Large manifesto statement */}
        <div
          className="font-[family-name:var(--font-display)] font-bold text-center leading-[0.9] tracking-[-0.025em] mb-6"
          style={{ fontSize: "clamp(42px, 8vw, 120px)" }}
        >
          {manifestoLines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ duration: 0.9, delay: i * 0.15, ease: [0.76, 0, 0.24, 1] }}
              >
                {line.text}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Secondary line */}
        <div
          className="font-[family-name:var(--font-display)] font-bold text-center leading-[0.95] tracking-[-0.02em]"
          style={{ fontSize: "clamp(28px, 5vw, 72px)" }}
        >
          {credo.map((line, i) => (
            <div key={i} className="overflow-hidden inline">
              <motion.span
                className="inline text-[var(--text-muted)]"
                initial={{ y: "110%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.5 + i * 0.12, ease: [0.76, 0, 0.24, 1] }}
              >
                {line.text}{" "}
              </motion.span>
            </div>
          ))}
          <div className="overflow-hidden inline">
            <motion.span
              className="inline text-[var(--accent-amber)] font-[family-name:var(--font-accent-display)] font-normal italic"
              initial={{ y: "110%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.74, ease: [0.76, 0, 0.24, 1] }}
            >
              {credoAccent}
            </motion.span>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 border border-[var(--border)] rounded-[var(--radius-xl)] overflow-hidden">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center py-10 md:py-12 ${i < stats.length - 1 ? "border-r border-b md:border-b-0 border-[var(--border)]" : ""} ${i === 1 ? "md:border-r" : ""}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.1 }}
              >
                <div
                  className="font-[family-name:var(--font-display)] font-bold text-[var(--text-primary)]"
                  style={{ fontSize: "clamp(32px, 5vw, 64px)" }}
                >
                  <NumberCounter to={stat.value} suffix={stat.suffix} duration={2000} />
                </div>
                <p className="text-label text-[var(--text-dim)] mt-2">{stat.label}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
