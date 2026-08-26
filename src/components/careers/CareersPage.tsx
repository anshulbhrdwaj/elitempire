"use client";

import { motion } from "framer-motion";

const VALUES = [
  {
    number: "01",
    title: "Extreme Craftsmanship",
    desc: "We do not ship slop or half-baked code. Every detail, transition, and backend query is scrutinized for elegance and speed.",
  },
  {
    number: "02",
    title: "Zero Bureaucracy",
    desc: "No endless status meetings, no middle managers. You write code, solve problems, and communicate directly with founders and clients.",
  },
  {
    number: "03",
    title: "Velocity with Purpose",
    desc: "We move at start-up speed while maintaining architectural integrity. Shipping fast is our baseline.",
  },
];

const ROLES = [
  {
    title: "Senior Full-Stack Engineer",
    type: "Full-time / Remote",
    stack: "React, Next.js, Node.js, PostgreSQL, TypeScript",
    desc: "Lead complex SaaS builds, multi-tenant database designs, and resilient API integrations.",
  },
  {
    title: "Creative Frontend & Motion Engineer",
    type: "Contract / Remote",
    stack: "GSAP, Three.js, React, Tailwind, Framer Motion",
    desc: "Transform state-of-the-art designs into fluid, Awwwards-worthy web experiences.",
  },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 px-4 sm:px-6 md:px-10 border-b border-[var(--border)] overflow-hidden">
        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />
        <div className="container relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-display-xl mb-6"
          >
            Build with <span className="text-accent">us.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-body-lg max-w-[48ch]"
          >
            We are always looking for hungry, elite builders who take pride in writing code that powers ambitious digital ventures.
          </motion.p>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad px-4 sm:px-6 md:px-10 border-b border-[var(--border)]">
        <div className="container">
          <h2 className="text-display-sm mb-12">Our culture</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]"
              >
                <span className="font-[family-name:var(--font-display)] font-800 text-[40px] text-[var(--accent)] block mb-4">
                  {v.number}
                </span>
                <h3 className="font-[family-name:var(--font-body)] font-700 text-[20px] text-[var(--text-primary)] mb-3">
                  {v.title}
                </h3>
                <p className="text-body text-[14px]">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="section-pad px-4 sm:px-6 md:px-10">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-display-sm mb-4">Open positions</h2>
              <p className="text-body max-w-md">
                Don&apos;t see a perfect match? Send us your portfolio and GitHub profile anyway.
              </p>
            </div>
            <a href="mailto:careers@elitempire.in" className="btn-outlined">
              Email your profile
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {ROLES.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-accent)] transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-[family-name:var(--font-body)] font-700 text-[22px] text-[var(--text-primary)]">
                      {role.title}
                    </h3>
                    <span className="text-label text-[9px] px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--accent)]">
                      {role.type}
                    </span>
                  </div>
                  <p className="text-body text-[14px] max-w-2xl">
                    {role.desc}
                  </p>
                  <span className="text-label text-[10px] text-[var(--text-dim)] mt-2">
                    Stack: {role.stack}
                  </span>
                </div>

                <a
                  href={`mailto:careers@elitempire.in?subject=Application for ${encodeURIComponent(role.title)}`}
                  className="btn-filled shrink-0 self-start md:self-center"
                >
                  Apply Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
