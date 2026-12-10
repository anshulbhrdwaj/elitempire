"use client";

// ── Sticky-Stack Services
// 6 service cards stack cleanly at the top of the viewport as you scroll.
// Fixed dimensions and stable spacing — zero scale-shrinking or layout morphing on scroll.
// 100% full opacity and sharp readability.

import { motion } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    title: "SaaS & Web Applications",
    description:
      "Full-stack SaaS platforms with multi-tenant architecture, subscription billing, role-based auth, real-time features, and dashboards that scale from day one to thousands of users.",
    tags: ["React", "Next.js", "PostgreSQL", "Stripe", "Vercel"],
    outcome: "Ship in 6–10 weeks",
    bg: "var(--surface)",
  },
  {
    number: "02",
    title: "MVP Development",
    description:
      "Scope, design, and ship production-ready MVPs in 4–8 weeks. You talk directly to the engineers building it — no middlemen, no agency bloat, no wasted sprints.",
    tags: ["Rapid Delivery", "TypeScript", "Supabase", "Design"],
    outcome: "Investors impressed",
    bg: "var(--surface-elevated)",
  },
  {
    number: "03",
    title: "Figma-to-Code Engineering",
    description:
      "Send us the file. We turn pixel-perfect Figma designs into pixel-perfect code — responsive, animated, and live — without losing a single design decision.",
    tags: ["React", "GSAP", "Framer Motion", "Tailwind"],
    outcome: "Your design, exactly",
    bg: "var(--surface)",
  },
  {
    number: "04",
    title: "Internal Tools & Automation",
    description:
      "Custom internal portals, workflow automation, and admin dashboards that eliminate repetitive human work. Built for your team, not for demos.",
    tags: ["Admin Portals", "Dashboards", "Automation", "APIs"],
    outcome: "Hours saved daily",
    bg: "var(--surface-elevated)",
  },
  {
    number: "05",
    title: "Staff Augmentation",
    description:
      "We embed as your senior engineering partner. We pick up exactly where your team can't — zero ramp-up drama, clean code, clean handoffs.",
    tags: ["Full-Stack", "TypeScript", "DevOps", "Architecture"],
    outcome: "Backlog cleared",
    bg: "var(--surface)",
  },
  {
    number: "06",
    title: "E-commerce & Storefronts",
    description:
      "High-converting storefronts with headless architecture, custom checkout flows, performance optimization, and integrations that make selling effortless.",
    tags: ["Shopify", "Next.js", "Stripe", "Analytics"],
    outcome: "Revenue up",
    bg: "var(--surface-elevated)",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  return (
    <div
      className="sticky top-20 sm:top-24 md:top-28 w-full mb-8 sm:mb-12 md:mb-16 last:mb-0"
      style={{ zIndex: 10 + index }}
    >
      <div className="container w-full">
        <div
          className="relative w-full rounded-[24px] sm:rounded-[28px] border border-[var(--border)] overflow-hidden shadow-2xl"
          style={{ background: service.bg }}
        >
          {/* Accent line at top */}
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{
              background: `linear-gradient(to right, transparent 5%, var(--accent) 50%, transparent 95%)`,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0 items-stretch">
            {/* Left: content */}
            <div className="p-6 sm:p-8 md:p-12 lg:p-14 flex flex-col justify-between min-h-[380px] xs:min-h-[420px] sm:min-h-[460px] md:min-h-[500px] lg:min-h-[520px]">
              {/* Top row */}
              <div className="flex items-start justify-between gap-4 mb-6 sm:mb-8 md:mb-10">
                <span
                  className="font-[family-name:var(--font-display)] font-800 leading-none text-[48px] xs:text-[56px] sm:text-[72px] md:text-[88px] lg:text-[104px] tracking-[-0.04em] select-none"
                  style={{ color: "rgba(196,30,74,0.16)", lineHeight: 1 }}
                >
                  {service.number}
                </span>
                <div className="flex gap-1.5 sm:gap-2 flex-wrap justify-end max-w-[65%] sm:max-w-[55%]">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-label text-[8px] xs:text-[9px] sm:text-[10px] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-[var(--border-accent)] text-[var(--text-dim)] bg-[var(--bg)]/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title & Description */}
              <div className="mt-auto">
                <h3 className="text-display-md text-[clamp(22px,4vw,42px)] leading-tight mb-3 sm:mb-4 md:mb-5">
                  {service.title}
                </h3>
                <p className="text-body-lg text-[13px] xs:text-[14px] sm:text-[15px] md:text-[16px] leading-relaxed max-w-[54ch] mb-6 sm:mb-8 text-[var(--text-muted)]">
                  {service.description}
                </p>

                {/* Outcome */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(196,30,74,0.8)]" />
                  <span className="text-label text-[var(--accent)] tracking-[0.16em] text-[9px] xs:text-[10px]">
                    {service.outcome}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: decorative number panel (desktop) */}
            <div className="hidden lg:flex items-center justify-center w-28 xl:w-32 border-l border-[var(--border)] relative overflow-hidden bg-[var(--bg)]/30">
              <span className="text-[var(--text-dim)] text-label tracking-[0.3em] rotate-90 whitespace-nowrap text-[10px]">
                SERVICE {service.number} / 06
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StickyServices() {
  return (
    <section
      className="relative pt-4 sm:pt-8 pb-12 sm:pb-16"
      aria-label="Services"
    >
      {/* Section label */}
      <div className="container py-12 sm:py-16 md:py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-display-lg"
        >
          What we <span className="text-accent">build.</span>
        </motion.h2>
      </div>

      {/* Stacked cards */}
      <div className="relative w-full">
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.number} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}
