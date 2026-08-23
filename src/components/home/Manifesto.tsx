"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import NumberCounter from "@/components/ui/NumberCounter";

const manifestoWords = [
  "We", "don't", "do", "generic.", "Every", "{problem}", "you're", "sitting", "on", "has", "a", "{solution}", "that", "ships.",
  "Manual", "chaos?", "{Automated.}", "Overloaded", "team?", "{Unblocked.}", "Figma", "collecting", "dust?", "{Built.}",
  "We", "solve", "the", "problem", "—", "then", "we", "make", "it", "{scale.}",
];

const stats = [
  { value: 45, suffix: "+", label: "Projects" },
  { value: 12, suffix: "+", label: "Countries" },
  { value: 3.2, suffix: "M+", label: "Reach" },
  { value: 98, suffix: "%", label: "On-time" },
];

export default function Manifesto() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-20%" });

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Background gradient blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full animate-float"
          style={{
            background:
              "radial-gradient(circle, rgba(153,121,80,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Manifesto text */}
      <div className="relative z-10 px-6 md:px-10 max-w-4xl mx-auto text-center" ref={textRef}>
        <div className="text-display-md leading-[1.15] tracking-[-0.02em]">
          {manifestoWords.map((word, i) => {
            const isAccent = word.startsWith("{");
            const cleanWord = word.replace(/[{}]/g, "");

            return (
              <motion.span
                key={i}
                initial={{ opacity: 0.08, y: 12 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.08, y: 12 }
                }
                transition={{
                  duration: 0.5,
                  delay: i * 0.04,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className={`inline-block mr-[0.3em] ${
                  isAccent ? "text-[var(--accent-amber)]" : ""
                }`}
              >
                {cleanWord === "websites." || cleanWord === "ads."
                  ? cleanWord
                  : cleanWord}
              </motion.span>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="relative z-10 mt-24 md:mt-32 px-6 md:px-10 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center py-8 md:py-0 ${
                i < stats.length - 1
                  ? "border-b md:border-b-0 md:border-r border-[var(--border)]"
                  : ""
              } ${i % 2 === 0 && i < stats.length - 1 ? "border-r md:border-r border-[var(--border)]" : ""}`}
            >
              <div className="text-display-lg text-[var(--text-primary)]">
                <NumberCounter
                  to={stat.value}
                  suffix={stat.suffix}
                  duration={2500}
                />
              </div>
              <p className="text-label text-[var(--text-muted)] mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
