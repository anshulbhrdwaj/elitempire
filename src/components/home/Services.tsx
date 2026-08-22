"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const services = [
  {
    index: "01",
    title: "Web Apps & SaaS",
    tagline: "From idea to revenue",
    description:
      "Multi-tenant SaaS platforms, complex dashboards, real-time applications, and B2B tools built with React, Next.js, and TypeScript. Engineered to scale from 10 to 10,000 users without rewrites.",
    tags: ["React", "Next.js", "TypeScript", "PostgreSQL", "Multi-tenancy"],
    color: "#4a9eff",
    orbClass: "orb-blue",
    stat: { val: "3.2M+", label: "Users across platforms" },
  },
  {
    index: "02",
    title: "Mobile & Software",
    tagline: "Native feel. Cross-platform reach.",
    description:
      "React Native apps for iOS and Android. Progressive Web Apps with offline-first architecture. Custom internal tools and B2B software that eliminates operational bottlenecks.",
    tags: ["React Native", "PWA", "iOS", "Android", "Offline-first"],
    color: "#997950",
    orbClass: "orb-amber",
    stat: { val: "4.8★", label: "Average App Store rating" },
  },
  {
    index: "03",
    title: "Systems & Architecture",
    tagline: "Infrastructure that holds under pressure.",
    description:
      "REST and GraphQL APIs, real-time data pipelines, microservices, database architecture, and cloud deployment. We design for the load you'll have in three years, not just today.",
    tags: ["Node.js", "GraphQL", "AWS", "Vercel", "Redis", "CI/CD"],
    color: "#88ddaa",
    orbClass: "orb-green",
    stat: { val: "99.9%", label: "Uptime SLA delivered" },
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.76, 0, 0.24, 1] }}
      className="group relative"
    >
      <div
        className="relative h-full rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10 flex flex-col justify-between overflow-hidden transition-all duration-700"
        style={{
          "--service-color": service.color,
        } as React.CSSProperties}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px transition-all duration-700 opacity-0 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
        />

        {/* Background glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[var(--radius-xl)]"
          style={{ background: `radial-gradient(ellipse 60% 50% at 50% 0%, ${service.color}10 0%, transparent 70%)` }}
        />

        {/* Orbital graphic */}
        <div className="relative w-16 h-16 mb-6">
          <div
            className="absolute inset-0 rounded-full border-2 opacity-30 transition-all duration-500 group-hover:opacity-70 group-hover:scale-110"
            style={{ borderColor: service.color }}
          />
          <div
            className="absolute inset-2 rounded-full border opacity-20 transition-all duration-700 group-hover:opacity-50 group-hover:rotate-45"
            style={{ borderColor: service.color, transform: "rotate(-20deg)" }}
          />
          <div
            className="absolute inset-[14px] rounded-full"
            style={{ backgroundColor: service.color }}
          />
          <span
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-[family-name:var(--font-mono)] font-bold"
            style={{ color: "#0A0A0B" }}
          >
            {service.index}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1">
          <p className="text-label mb-2" style={{ color: service.color }}>
            {service.tagline}
          </p>
          <h3
            className="font-[family-name:var(--font-display)] font-bold text-[var(--text-primary)] mb-4 leading-tight"
            style={{ fontSize: "clamp(22px, 2.5vw, 32px)" }}
          >
            {service.title}
          </h3>
          <p className="text-body text-[14px] leading-[1.75]">{service.description}</p>
        </div>

        {/* Stat */}
        <div
          className="mt-6 pt-5 border-t flex items-center justify-between"
          style={{ borderColor: `${service.color}20` }}
        >
          <div>
            <div
              className="font-[family-name:var(--font-display)] font-bold"
              style={{ fontSize: "clamp(20px, 2vw, 26px)", color: service.color }}
            >
              {service.stat.val}
            </div>
            <div className="text-label text-[var(--text-dim)] mt-0.5">{service.stat.label}</div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 justify-end max-w-[200px]">
            {service.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] px-2 py-1 rounded-full"
                style={{
                  color: service.color,
                  border: `1px solid ${service.color}30`,
                  background: `${service.color}08`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section ref={ref} className="relative py-24 md:py-36 px-6 md:px-10 border-t border-[var(--border)]" style={{ zIndex: 1 }}>
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-label text-[var(--accent-amber)] mb-4 block"
            >
              — WHAT WE BUILD
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-display-md"
            >
              Three disciplines.{" "}
              <span className="text-accent">One studio.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-body text-[var(--text-muted)] max-w-sm"
          >
            We don't offer everything. We go deep on three interconnected capabilities — and build the complete product, not just a part of it.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.index} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
