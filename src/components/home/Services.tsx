"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
    title: "Web Apps & SaaS",
    description: "High-performance web apps, multi-tenant SaaS platforms, and cloud applications built with React, Next.js, and TypeScript.",
    tags: ["React", "Next.js", "SaaS", "TypeScript"],
    span: "col-span-6 lg:col-span-4",
    height: "min-h-[280px] md:min-h-[320px]",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2" />
      </svg>
    ),
    title: "Mobile Apps & Software",
    description: "Native and cross-platform mobile apps, progressive web applications, and custom software tools engineered for speed.",
    tags: ["React Native", "iOS / Android", "PWA", "Software"],
    span: "col-span-6 lg:col-span-4",
    height: "min-h-[280px] md:min-h-[320px]",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: "Systems & Architecture",
    description: "Robust backend infrastructure, REST/GraphQL APIs, real-time data pipelines, and scalable database systems.",
    tags: ["Node.js", "APIs", "PostgreSQL", "Cloud Infra"],
    span: "col-span-12 lg:col-span-4",
    height: "min-h-[280px] md:min-h-[320px]",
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
            — WHAT WE DO
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-display-md"
          >
            Services that we{" "}
            <span className="text-accent">deliver.</span>
          </motion.h2>
        </div>

        {/* Bento grid */}
        <div className="flex flex-col lg:flex-row gap-3 md:gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.2 + i * 0.1,
                ease: [0.76, 0, 0.24, 1],
              }}
              className={`${service.span} ${service.height}`}
            >
              <div className="group relative h-full bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-xl)] p-6 md:p-8 flex flex-col justify-between overflow-hidden hover:border-[var(--accent-amber)]/30 transition-all duration-500">
                {/* Inset shadow for cutout depth */}
                <div
                  className="absolute inset-0 rounded-[var(--radius-xl)] pointer-events-none transition-all duration-500"
                  style={{
                    boxShadow:
                      "inset 0 2px 20px rgba(0,0,0,0.3), inset 0 -1px 0 rgba(255,255,255,0.02)",
                  }}
                />

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-[var(--radius-xl)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%, rgba(153, 121, 80, 0.08) 0%, transparent 60%)",
                  }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-[var(--accent-amber-dim)] text-[var(--accent-amber)] mb-5 group-hover:bg-[var(--accent-amber)] group-hover:text-[var(--bg)] transition-all duration-400">
                    {service.icon}
                  </div>

                  <h3 className="font-[family-name:var(--font-body)] font-bold text-[18px] md:text-[20px] text-[var(--text-primary)] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-body text-[13px] md:text-[14px]">
                    {service.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5 relative z-10">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] md:text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] px-3 py-1.5 rounded-full bg-[var(--bg)] border border-[var(--border)] text-[var(--text-dim)] group-hover:text-[var(--text-muted)] group-hover:border-[var(--accent-amber)]/20 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
