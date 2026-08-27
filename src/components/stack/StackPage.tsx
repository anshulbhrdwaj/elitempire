"use client";

import { motion } from "framer-motion";
import { THEME_COLORS } from "@/lib/theme";

const STACK_GROUPS = [
  {
    category: "Frontend",
    tools: [
      { name: "React", why: "Component-based UI with the largest ecosystem. Every interface we ship starts here.", icon: "react" },
      { name: "Next.js", why: "Full-stack React framework. Server components, API routes, edge functions — one codebase.", icon: "nextdotjs" },
      { name: "TypeScript", why: "Type safety catches bugs before deployment. Non-negotiable for production code.", icon: "typescript" },
      { name: "Tailwind CSS", why: "Utility-first styling that ships fast and stays maintainable across teams.", icon: "tailwindcss" },
    ],
  },
  {
    category: "Animation & 3D",
    tools: [
      { name: "GSAP", why: "Industry-standard animation library. ScrollTrigger, pinning, horizontal pan — reliable and performant.", icon: "greensock" },
      { name: "Framer Motion", why: "React-native animations, layout transitions, gesture support — seamless and declarative.", icon: "framer" },
      { name: "Three.js", why: "WebGL abstraction for 3D experiences. Interactive spheres, particles, and product visualizations.", icon: "threedotjs" },
    ],
  },
  {
    category: "Backend & Database",
    tools: [
      { name: "Node.js", why: "JavaScript runtime for API servers, serverless functions, and build tooling.", icon: "nodedotjs" },
      { name: "PostgreSQL", why: "Battle-tested relational database. ACID compliance, full-text search, JSON columns.", icon: "postgresql" },
      { name: "Supabase", why: "Open-source Firebase alternative. Auth, real-time, storage, edge functions — all in one.", icon: "supabase" },
      { name: "Prisma", why: "Type-safe ORM for PostgreSQL. Migrations, introspection, and query building.", icon: "prisma" },
    ],
  },
  {
    category: "Infrastructure",
    tools: [
      { name: "Vercel", why: "Zero-config deployment for Next.js. Preview deploys, edge network, analytics.", icon: "vercel" },
      { name: "GitHub", why: "Version control, code review, CI/CD via Actions. Every project lives here.", icon: "github" },
      { name: "Stripe", why: "Payments, subscriptions, invoicing. The standard for SaaS billing.", icon: "stripe" },
      { name: "Resend", why: "Modern email API. Transactional emails with React templates.", icon: "resend" },
    ],
  },
];

export default function StackPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 border-b border-[var(--border)] overflow-hidden">
        <div className="absolute inset-0 grid-pattern pointer-events-none" />
        <div className="container relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display-xl mb-6"
          >
            Our <span className="text-accent">stack.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg max-w-[48ch]"
          >
            We pick tools that ship fast, scale well, and don't require a PhD to maintain. Here's what's in the toolbox.
          </motion.p>
        </div>
      </section>

      {/* Stack groups */}
      <section className="section-pad">
        <div className="container">
          <div className="flex flex-col gap-20">
            {STACK_GROUPS.map((group, gi) => (
              <div key={group.category}>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="text-display-sm mb-10"
                >
                  {group.category}
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.tools.map((tool, i) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex gap-5 p-6 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-accent)] transition-colors duration-300"
                    >
                      {/* Icon */}
                      <div className="shrink-0 pt-0.5">
                        <img
                          src={`https://cdn.simpleicons.org/${tool.icon}/${THEME_COLORS.accent.replace("#", "")}`}
                          alt={tool.name}
                          width={24}
                          height={24}
                          loading="lazy"
                          decoding="async"
                          className="w-6 h-6 opacity-60"
                        />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col gap-2">
                        <span className="font-[family-name:var(--font-body)] font-600 text-[16px] text-[var(--text-primary)] tracking-[-0.01em]">
                          {tool.name}
                        </span>
                        <span className="text-body text-[13px]">
                          {tool.why}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
