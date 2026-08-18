"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const logos = [
  { name: "Next.js", icon: "▲" },
  { name: "React", icon: "⚛" },
  { name: "Node.js", icon: "⬢" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Vercel", icon: "▲" },
  { name: "Figma", icon: "◆" },
];

const trustStats = [
  { value: "5+", label: "Live Products Shipped" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24hr", label: "Response Time" },
  { value: "2026", label: "Actively Building" },
];

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 md:py-20 px-6 md:px-10 border-b border-[var(--border)]">
      <div className="max-w-[1400px] mx-auto">
        {/* Trust stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {trustStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`text-center py-4 ${
                i < trustStats.length - 1
                  ? "md:border-r border-[var(--border)]"
                  : ""
              }`}
            >
              <div className="font-[family-name:var(--font-display)] font-bold text-[28px] md:text-[36px] text-[var(--accent-amber)]">
                {stat.value}
              </div>
              <p className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] uppercase tracking-[0.12em] mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
