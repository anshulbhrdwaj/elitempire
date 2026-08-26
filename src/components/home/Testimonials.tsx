"use client";

// Testimonials — 3-column quote grid layout family.
// Distinct from all other sections. Real quotes max 3 lines.
// 2 dark-tinted cards + 1 with gold-pattern background for visual variety.
// Attribution: name + role + company. No em-dashes.

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "Elitempire delivered our SaaS MVP in 6 weeks. The code quality was exceptional — we scaled to 400 users without touching the architecture.",
    name: "James Hartley",
    role: "Founder",
    company: "DataSync",
    variant: "dark",
  },
  {
    quote: "They took our Figma file and turned it into a pixel-perfect, animated product. Every interaction felt intentional. Our conversion rate jumped 34%.",
    name: "Priya Nair",
    role: "Head of Product",
    company: "Claro",
    variant: "accent",
  },
  {
    quote: "We embedded them into our existing team for 3 months. Zero ramp-up friction. They shipped features faster than our senior engineers.",
    name: "Marcus Webb",
    role: "CTO",
    company: "Ventus Capital",
    variant: "dark",
  },
];

function TestimonialCard({ t, index }: { t: typeof TESTIMONIALS[0]; index: number }) {
  const isAccent = t.variant === "accent";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative flex flex-col justify-between rounded-[var(--radius-xl)] p-8 sm:p-10 border overflow-hidden"
      style={{
        background: isAccent
          ? `linear-gradient(135deg, rgba(200,169,126,0.1), rgba(200,169,126,0.04))`
          : `var(--surface)`,
        borderColor: isAccent ? "rgba(200,169,126,0.2)" : "var(--border)",
        minHeight: "280px",
      }}
    >
      {/* Background grid pattern for accent card */}
      {isAccent && (
        <div
          className="absolute inset-0 pointer-events-none opacity-50"
          style={{
            backgroundImage: `
              linear-gradient(rgba(200,169,126,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(200,169,126,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px",
          }}
        />
      )}

      {/* Quote mark */}
      <div className="relative z-10">
        <span
          className="block font-[family-name:var(--font-display)] text-[64px] leading-[0.7] mb-6"
          style={{ color: isAccent ? "rgba(200,169,126,0.4)" : "var(--border)" }}
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {/* Quote body — max 3 lines of body */}
        <blockquote className="text-body text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-[40ch] mb-8">
          {t.quote}
        </blockquote>
      </div>

      {/* Attribution — no em-dash */}
      <div className="relative z-10 flex items-center gap-3 mt-auto pt-6 border-t border-[var(--border)]">
        <div
          className="w-8 h-8 rounded-full shrink-0"
          style={{
            background: isAccent
              ? "linear-gradient(135deg, rgba(200,169,126,0.4), rgba(200,169,126,0.1))"
              : "var(--surface-elevated)",
            border: "1px solid var(--border-accent)",
          }}
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-[family-name:var(--font-body)] font-600 text-[13px] text-[var(--text-primary)]">
            {t.name}
          </span>
          <span className="text-label text-[var(--text-dim)] text-[9px]">
            {t.role}, {t.company}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="section-pad px-4 sm:px-6 md:px-10 border-t border-[var(--border)]"
      aria-label="Client testimonials"
    >
      <div className="container">
        {/* Header — no eyebrow */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-display-md mb-14"
        >
          Clients speak.{" "}
          <span className="text-accent">We deliver.</span>
        </motion.h2>

        {/* 3-column card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
