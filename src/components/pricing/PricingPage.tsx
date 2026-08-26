"use client";

// Pricing — 3-tier card grid (not a table).
// Each tier: a card with features list, price range, and CTA.
// ONE CTA intent: "Start a Project" — consistent with all other CTAs.

import { motion } from "framer-motion";
import { CheckCircle } from "@phosphor-icons/react";

const TIERS = [
  {
    name: "Starter",
    subtitle: "Perfect for MVPs and landing pages",
    price: "From $3,000",
    timeframe: "3–5 weeks",
    features: [
      "Up to 5 pages or screens",
      "React / Next.js frontend",
      "Basic backend + database",
      "Vercel deployment",
      "Figma design included",
      "14-day post-launch support",
    ],
    highlight: false,
    cta: "Start a Project",
  },
  {
    name: "Growth",
    subtitle: "For full SaaS products and web apps",
    price: "From $8,000",
    timeframe: "6–12 weeks",
    features: [
      "Full-stack SaaS platform",
      "Auth, billing, and dashboards",
      "Admin panel included",
      "API integrations",
      "Mobile-responsive design",
      "30-day post-launch support",
      "Performance optimization",
    ],
    highlight: true,
    cta: "Start a Project",
  },
  {
    name: "Scale",
    subtitle: "Enterprise features and ongoing partnership",
    price: "Custom pricing",
    timeframe: "Ongoing",
    features: [
      "Everything in Growth",
      "Multi-tenant architecture",
      "Dedicated engineering hours",
      "Bi-weekly strategy calls",
      "Code audits and refactors",
      "Unlimited post-launch support",
      "Priority response SLA",
    ],
    highlight: false,
    cta: "Start a Project",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 md:px-10 border-b border-[var(--border)] overflow-hidden">
        <div className="absolute inset-0 grid-pattern pointer-events-none" />
        <div className="container relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display-xl mb-6"
          >
            Honest{" "}
            <span className="text-accent">pricing.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg max-w-[48ch]"
          >
            No agency markup. No hidden retainers. Fixed-price for defined scope. We tell you the number before we start.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section-pad px-4 sm:px-6 md:px-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TIERS.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-[var(--radius-xl)] border p-8 sm:p-10 flex flex-col gap-8"
                style={{
                  background: tier.highlight
                    ? `linear-gradient(135deg, rgba(200,169,126,0.1), rgba(200,169,126,0.03))`
                    : `var(--surface)`,
                  borderColor: tier.highlight
                    ? "rgba(200,169,126,0.3)"
                    : "var(--border)",
                }}
              >
                {tier.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="btn-filled text-[9px] px-5 py-2">Most Popular</span>
                  </div>
                )}

                {/* Tier header */}
                <div>
                  <span className="text-label text-[var(--text-dim)] text-[9px] mb-3 block">{tier.subtitle}</span>
                  <h2 className="font-[family-name:var(--font-display)] font-800 text-[32px] tracking-[-0.02em] text-[var(--text-primary)] mb-2">
                    {tier.name}
                  </h2>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="font-[family-name:var(--font-display)] font-700 text-[28px] tracking-tight text-[var(--accent)]">
                      {tier.price}
                    </span>
                  </div>
                  <span className="text-label text-[var(--text-dim)] text-[9px]">
                    {tier.timeframe}
                  </span>
                </div>

                {/* Hairline */}
                <div className="h-px bg-[var(--border)]" />

                {/* Features */}
                <ul className="flex flex-col gap-3.5 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-body text-[14px] text-[var(--text-secondary)]">
                      <CheckCircle
                        size={16}
                        weight="bold"
                        className="shrink-0 mt-0.5"
                        style={{ color: tier.highlight ? "var(--accent)" : "var(--text-muted)" }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="/contact"
                  className={tier.highlight ? "btn-filled" : "btn-outlined"}
                >
                  {tier.cta}
                </a>
              </motion.div>
            ))}
          </div>

          {/* Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-body text-[12px] text-[var(--text-dim)] mt-10 text-center"
          >
            All prices are indicative. We scope every project individually before quoting. No obligations.
          </motion.p>
        </div>
      </section>
    </>
  );
}
