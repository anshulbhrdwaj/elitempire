"use client";

// ── GSAP Sticky-Stack Services (canonical Section 5.A pattern from taste skill)
// 6 service cards stack as user scrolls. Each card pins at viewport top.
// start: "top top", pin: true, pinSpacing: false — per canonical skeleton.

import { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    number: "01",
    title: "SaaS & Web Applications",
    description: "Full-stack SaaS platforms with multi-tenant architecture, subscription billing, role-based auth, real-time features, and dashboards that scale from day one to thousands of users.",
    tags: ["React", "Next.js", "PostgreSQL", "Stripe", "Vercel"],
    outcome: "Ship in 6–10 weeks",
    bg: "var(--surface)",
  },
  {
    number: "02",
    title: "MVP Development",
    description: "Scope, design, and ship production-ready MVPs in 4–8 weeks. You talk directly to the engineers building it — no middlemen, no agency bloat, no wasted sprints.",
    tags: ["Rapid Delivery", "TypeScript", "Supabase", "Design"],
    outcome: "Investors impressed",
    bg: "var(--surface-elevated)",
  },
  {
    number: "03",
    title: "Figma-to-Code Engineering",
    description: "Send us the file. We turn pixel-perfect Figma designs into pixel-perfect code — responsive, animated, and live — without losing a single design decision.",
    tags: ["React", "GSAP", "Framer Motion", "Tailwind"],
    outcome: "Your design, exactly",
    bg: "var(--surface)",
  },
  {
    number: "04",
    title: "Internal Tools & Automation",
    description: "Custom internal portals, workflow automation, and admin dashboards that eliminate repetitive human work. Built for your team, not for demos.",
    tags: ["Admin Portals", "Dashboards", "Automation", "APIs"],
    outcome: "Hours saved daily",
    bg: "var(--surface-elevated)",
  },
  {
    number: "05",
    title: "Staff Augmentation",
    description: "We embed as your senior engineering partner. We pick up exactly where your team can't — zero ramp-up drama, clean code, clean handoffs.",
    tags: ["Full-Stack", "TypeScript", "DevOps", "Architecture"],
    outcome: "Backlog cleared",
    bg: "var(--surface)",
  },
  {
    number: "06",
    title: "E-commerce & Storefronts",
    description: "High-converting storefronts with headless architecture, custom checkout flows, performance optimization, and integrations that make selling effortless.",
    tags: ["Shopify", "Next.js", "Stripe", "Analytics"],
    outcome: "Revenue up",
    bg: "var(--surface-elevated)",
  },
];

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  return (
    <div
      className="stack-card sticky top-0 min-h-[100dvh] flex items-center px-4 sm:px-6 md:px-10"
      style={{ zIndex: 10 + index }}
    >
      <div className="container w-full">
        <div
          className="relative w-full rounded-[var(--radius-xl)] border border-[var(--border)] overflow-hidden"
          style={{ background: service.bg }}
        >
          {/* Accent line at top */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(to right, transparent, var(--accent), transparent)` }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">
            {/* Left: content */}
            <div className="p-6 sm:p-10 md:p-14 flex flex-col justify-between min-h-[60vh]">
              {/* Top row */}
              <div className="flex items-start justify-between mb-10">
                <span
                  className="font-[family-name:var(--font-display)] font-800 leading-none text-[clamp(56px,8vw,112px)] tracking-[-0.04em]"
                  style={{ color: "rgba(200,169,126,0.08)", lineHeight: 1 }}
                >
                  {service.number}
                </span>
                <div className="flex gap-2 flex-wrap justify-end max-w-[50%]">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-label text-[10px] px-3 py-1.5 rounded-full border border-[var(--border-accent)] text-[var(--text-dim)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div className="mt-auto">
                <h3 className="text-display-md mb-6">{service.title}</h3>
                <p className="text-body-lg max-w-[52ch] mb-10">{service.description}</p>

                {/* Outcome */}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  <span className="text-label text-[var(--accent)] tracking-[0.16em] text-[10px]">
                    {service.outcome}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: decorative number panel */}
            <div
              className="hidden lg:flex items-center justify-center w-32 border-l border-[var(--border)] relative overflow-hidden"
            >
              <span
                className="text-[var(--text-dim)] text-label tracking-[0.3em] rotate-90 whitespace-nowrap text-[10px]"
              >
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
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !ref.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".stack-card");

      cards.forEach((card, i) => {
        if (i === cards.length - 1) return; // last card doesn't pin

        // Pin each card at viewport top
        ScrollTrigger.create({
          trigger: card,
          start: "top top",           // canonical: top top
          endTrigger: cards[cards.length - 1],
          end: "top top",
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        // Scale + fade previous card as next one arrives
        gsap.to(card.querySelector(".relative"), {
          scale: 0.93,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section ref={ref} className="relative pt-8" aria-label="Services">
      {/* Section label — part of eyebrow budget */}
      <div className="container py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-display-lg"
        >
          What we{" "}
          <span className="text-accent">build.</span>
        </motion.h2>
      </div>

      {/* Stacked cards */}
      {SERVICES.map((service, i) => (
        <ServiceCard key={service.number} service={service} index={i} />
      ))}
    </section>
  );
}
