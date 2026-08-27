"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TextReveal from "@/components/ui/TextReveal";
import { THEME_COLORS } from "@/lib/theme";

const team = [
  {
    name: "Ria Sekhri",
    role: "UI/UX & PRODUCT ENGINEER",
    roleColor: THEME_COLORS.accent,
    bio: "Architect of intuitive digital interfaces. Ria designs pixel-perfect web apps, SaaS platforms, and seamless software interfaces engineered for maximum user engagement.",
    skills: [
      "UI/UX",
      "Product Design",
      "Figma",
      "Design Systems",
      "Web Apps",
      "Mobile UX",
    ],
    link: {
      label: "View LinkedIn",
      href: "https://www.linkedin.com/company/elitempire-in",
    },
    side: "left" as const,
  },
  {
    name: "Anshul Bhardwaj",
    role: "FULL-STACK DEVELOPER",
    roleColor: THEME_COLORS.accent,
    bio: "Architect of invisible systems. Anshul builds digital infrastructure that scales — from real-time dashboards to elegant SaaS platforms that enterprises depend on. Every architecture decision serves the next three years.",
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "DevOps",
      "TypeScript",
    ],
    link: {
      label: "View LinkedIn",
      href: "https://www.linkedin.com/company/elitempire-in",
    },
    side: "right" as const,
  },
];

function FloatingCodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: -1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      viewport={{ once: true }}
      className="absolute top-6 right-4 md:top-12 md:right-6 w-[220px] md:w-[280px] glass rounded-2xl p-3 md:p-4 z-20 animate-float hidden sm:block"
    >
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-2 h-2 rounded-full bg-[var(--text-dim)]" />
        <div className="w-2 h-2 rounded-full bg-[var(--text-muted)]/50" />
        <div className="w-2 h-2 rounded-full bg-[var(--accent)]/70" />
        <span className="ml-2 text-[8px] font-[family-name:var(--font-mono)] text-[var(--text-dim)]">
          optimize.ts
        </span>
      </div>
      <pre className="text-[9px] md:text-[10px] font-[family-name:var(--font-mono)] text-[var(--accent)] leading-[1.5] overflow-hidden">
        <code>{`async function optimize<T>(
  query: QueryBuilder<T>,
) {
  const plan = analyze(query);
  return execute(plan, {
    cache: '5m',
  });
}`}</code>
      </pre>
    </motion.div>
  );
}

function FloatingChartCard() {
  const data = [65, 78, 42, 91, 56, 83, 45, 72, 88, 95, 68, 80];
  const maxVal = Math.max(...data);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      viewport={{ once: true }}
      className="absolute top-6 left-4 md:top-12 md:left-6 w-[220px] md:w-[280px] glass rounded-2xl p-3 md:p-4 z-20 animate-float hidden sm:block border border-[var(--border-accent)]"
      style={{ animationDelay: "1s" }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[8px] md:text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] uppercase tracking-wider">
          Growth Metrics
        </span>
        <span className="text-[9px] font-[family-name:var(--font-mono)] font-bold text-[var(--accent)] flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          +127%
        </span>
      </div>
      <div className="flex items-end gap-[3px] h-[50px] pt-1">
        {data.map((val, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: `${Math.max(15, (val / maxVal) * 100)}%` }}
            transition={{ duration: 0.8, delay: 0.6 + i * 0.04 }}
            viewport={{ once: true }}
            className="flex-1 rounded-t-[2px] bg-gradient-to-t from-[var(--accent-base)] via-[var(--accent)] to-[var(--accent-light)] shadow-[0_0_8px_rgba(179,46,77,0.25)]"
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section
      ref={ref}
      className="bg-[var(--surface)] border-t border-[var(--border)] overflow-hidden"
    >
      {/* Section header */}
      <div className="container pt-16 md:pt-28 pb-8 md:pb-12">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent)] mb-4 block"
        >
          — THE TEAM
        </motion.span>
        <div className="text-display-md">
          <TextReveal stagger delay={200}>
            Two minds,
          </TextReveal>
          <br />
          <span className="text-accent">
            <TextReveal delay={500}>one vision.</TextReveal>
          </span>
        </div>
      </div>

      {/* GTA-style hero photo with team info overlaid */}
      <div className="container relative mt-10 sm:mt-16 md:mt-24 lg:mt-32">
        {/* Main frame container */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="relative w-full aspect-[16/11] sm:aspect-[16/9] md:aspect-[16/8] lg:aspect-[16/7]"
        >
          {/* Card Backdrop (contained with rounded corners & borders) */}
          <div className="absolute inset-0 rounded-[var(--radius-xl)] border border-[var(--border)] bg-gradient-to-b from-[#1C0006]/40 via-[var(--surface-raised)]/70 to-[var(--surface)] overflow-hidden shadow-2xl">
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-[var(--surface)]/30 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1C0006]/40 via-transparent to-[#1C0006]/40 pointer-events-none" />

            {/* Neon glow accents */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1C0006] via-[var(--accent)] to-[#1C0006] opacity-50" />
          </div>

          {/* Floating cards */}
          <FloatingChartCard />
          <FloatingCodeCard />

          {/* Overflowing cutout team image popping out from the top */}
          <div className="absolute inset-x-0 bottom-0 top-[-72%] sm:top-[-70%] md:top-[-58%] lg:top-[-65%] flex items-end justify-center pointer-events-none z-10">
            <motion.img
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              src="/images/us2.png"
              alt="Ria Sekhri and Anshul Bhardwaj — the Elitempire team"
              width={1013}
              height={1800}
              className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_-15px_30px_rgba(0,0,0,0.6)]"
              loading="eager"
              decoding="async"
            />
          </div>

          {/* Subtle bottom gradient blending feet into card base */}
          <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/70 to-transparent pointer-events-none z-15 rounded-b-[var(--radius-xl)]" />

          {/* Name labels — GTA character intro style */}
          <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 z-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] text-[var(--accent)] uppercase tracking-[0.2em] block mb-1">
                UI/UX & Product Engineer
              </span>
              <h3 className="font-[family-name:var(--font-display)] font-bold text-[20px] sm:text-[28px] md:text-[36px] text-[var(--text-primary)] leading-none">
                Ria
              </h3>
              <span className="font-[family-name:var(--font-display)] font-bold text-[20px] sm:text-[28px] md:text-[36px] text-[var(--text-primary)]/60 leading-none">
                Sekhri
              </span>
            </motion.div>
          </div>

          <div className="absolute bottom-4 sm:bottom-8 right-4 sm:right-8 z-20 text-right">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              viewport={{ once: true }}
            >
              <span className="text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] text-[var(--accent)] uppercase tracking-[0.2em] block mb-1">
                Full-Stack Developer
              </span>
              <h3 className="font-[family-name:var(--font-display)] font-bold text-[20px] sm:text-[28px] md:text-[36px] text-[var(--text-primary)] leading-none">
                Anshul
              </h3>
              <span className="font-[family-name:var(--font-display)] font-bold text-[20px] sm:text-[28px] md:text-[36px] text-[var(--text-primary)]/60 leading-none">
                Bhardwaj
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Team info cards below */}
      <div className="container grid grid-cols-1 md:grid-cols-2 border-t border-[var(--border)]">
        {team.map((person, i) => (
          <motion.div
            key={person.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: i * 0.15,
              ease: [0.76, 0, 0.24, 1],
            }}
            className={`p-6 sm:p-8 md:p-12 ${
              i === 0 ? "md:border-r border-[var(--border)]" : ""
            } border-b md:border-b-0 border-[var(--border)]`}
          >
            <h3 className="text-display-sm mb-1">{person.name}</h3>
            <span
              className="text-label text-[12px] mb-4 md:mb-6 block"
              style={{ color: person.roleColor }}
            >
              {person.role}
            </span>

            <p className="text-body max-w-md mb-5 md:mb-6">{person.bio}</p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mb-5 md:mb-6">
              {person.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.1em] px-2.5 sm:px-3 py-1 sm:py-1.5 border border-[var(--border)] rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Link */}
            <a
              href={person.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-label text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              {person.link.label}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M1 11L11 1M11 1H5M11 1V7"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
