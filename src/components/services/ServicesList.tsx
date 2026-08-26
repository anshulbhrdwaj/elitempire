"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    title: "SaaS & Web Application Development",
    description: "Full-stack SaaS platforms built to scale. Multi-tenant architecture, subscription billing via Stripe, role-based access control, real-time features, admin dashboards, and analytics — all engineered from day one for thousands of users.",
    deliverables: ["Architecture design", "Auth + billing integration", "Admin dashboard", "User analytics", "Deployment pipeline"],
    tags: ["React", "Next.js", "PostgreSQL", "Stripe", "TypeScript", "Vercel"],
    timeframe: "8–16 weeks",
  },
  {
    number: "02",
    title: "MVP Development",
    description: "From a napkin sketch to a production-ready product in 4–8 weeks. We scope, design, and ship fast — without cutting corners. You talk directly to the engineers building it. No PM layers, no miscommunication, no surprises.",
    deliverables: ["Technical scoping", "UI/UX design", "Full-stack build", "Production deploy", "First 30 days support"],
    tags: ["Rapid Build", "React", "Supabase", "Figma", "TypeScript"],
    timeframe: "4–8 weeks",
  },
  {
    number: "03",
    title: "Figma-to-Code Engineering",
    description: "Your design file is a promise to your users. We keep it. We convert pixel-perfect Figma designs into pixel-perfect, performant, animated code. Every interaction, every hover state, every breakpoint — exactly as designed.",
    deliverables: ["Component system", "Responsive implementation", "Animations & transitions", "Accessibility audit", "Handoff documentation"],
    tags: ["React", "CSS", "Framer Motion", "GSAP", "Tailwind"],
    timeframe: "2–6 weeks",
  },
  {
    number: "04",
    title: "Internal Tools & Automation",
    description: "Replace fragile spreadsheets and manual processes with custom software. We build role-based admin portals, workflow automation, data pipelines, and dashboards that save your team hours every week.",
    deliverables: ["Requirements mapping", "Database schema", "Admin portal", "API integrations", "User training"],
    tags: ["Next.js", "PostgreSQL", "Prisma", "Zapier", "REST APIs"],
    timeframe: "4–10 weeks",
  },
  {
    number: "05",
    title: "Staff Augmentation",
    description: "We embed as senior contributors into your existing team. We inherit your codebase, follow your Git workflow, attend your standups, and ship features — without any of the overhead of hiring full-time.",
    deliverables: ["Code review", "Feature development", "Architecture guidance", "Documentation", "Knowledge transfer"],
    tags: ["Full-Stack", "TypeScript", "Code Quality", "DevOps"],
    timeframe: "Monthly retainer",
  },
  {
    number: "06",
    title: "E-commerce & Storefronts",
    description: "High-converting storefronts with headless architecture, custom checkout flows, product catalog systems, and performance optimization. We make the buying experience feel effortless for your customers.",
    deliverables: ["Storefront design", "Checkout engineering", "Payment integration", "SEO optimization", "Performance audit"],
    tags: ["Next.js", "Shopify", "Stripe", "Analytics", "Core Web Vitals"],
    timeframe: "4–8 weeks",
  },
];

export default function ServicesList() {
  return (
    <section className="section-pad px-4 sm:px-6 md:px-10" aria-label="All services">
      <div className="container">
        <div className="flex flex-col gap-0">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-[var(--border)] last:border-b py-16"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-10 lg:gap-16 items-start">
                {/* Number */}
                <span className="font-[family-name:var(--font-display)] font-800 text-[64px] leading-none tracking-[-0.04em] text-[var(--border)] select-none">
                  {service.number}
                </span>

                {/* Content */}
                <div className="flex flex-col gap-6">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-label text-[9px] px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--text-dim)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-display-sm">{service.title}</h2>
                  <p className="text-body max-w-[58ch]">{service.description}</p>

                  {/* Deliverables */}
                  <div className="flex flex-col gap-2 mt-2">
                    {service.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-3 text-body text-[13px] text-[var(--text-muted)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeframe */}
                <div className="flex flex-col items-start lg:items-end gap-2 lg:pt-4">
                  <span className="text-label text-[var(--text-dim)] text-[9px] mb-1">Typical timeline</span>
                  <span className="font-[family-name:var(--font-body)] font-600 text-[var(--text-primary)] text-[15px]">
                    {service.timeframe}
                  </span>
                  <a href="/contact" className="btn-outlined mt-4 text-[10px] px-5 py-3">
                    Start a Project
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
