"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { works } from "@/lib/works";
import TextReveal from "@/components/ui/TextReveal";
import type { CaseStudy } from "@/lib/works";

import IframePreview from "@/components/ui/IframePreview";

// Bento grid layout definitions — varied sizes for visual rhythm
const bentoLayouts = [
  { span: "col-span-12 md:col-span-7", height: "h-[420px] sm:h-[460px] md:h-[500px]" },
  { span: "col-span-12 md:col-span-5", height: "h-[420px] sm:h-[460px] md:h-[500px]" },
  { span: "col-span-12 md:col-span-5", height: "h-[420px] sm:h-[460px] md:h-[500px]" },
  { span: "col-span-12 md:col-span-7", height: "h-[420px] sm:h-[460px] md:h-[500px]" },
  { span: "col-span-12",               height: "h-[400px] sm:h-[440px] md:h-[480px]" },
];

function BentoCard({
  project,
  index,
}: {
  project: CaseStudy;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  const layout = bentoLayouts[index % bentoLayouts.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: (index % 2) * 0.12,
        ease: [0.76, 0, 0.24, 1],
      }}
      className={`${layout.span} ${layout.height}`}
    >
      <div className="group relative h-full rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border)] hover:border-[var(--accent-amber)]/40 transition-all duration-600 flex flex-col justify-between bg-[var(--surface)] p-3.5 sm:p-5">
        {/* Top Header: Number & Services */}
        <div className="flex items-center justify-between z-10 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] tracking-[0.15em]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-muted)]">
              • {project.year}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {project.services.map((service) => (
              <span
                key={service}
                className="text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] px-2.5 py-0.5 rounded-full hidden sm:inline-block"
                style={{
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}25`,
                  background: `${project.accentColor}08`,
                }}
              >
                {service}
              </span>
            ))}
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
          </div>
        </div>

        {/* Live Iframe Preview Container */}
        <div className="relative flex-1 w-full my-2 overflow-hidden rounded-xl">
          {project.liveUrl ? (
            <IframePreview url={project.liveUrl} title={project.title} accentColor={project.accentColor} />
          ) : (
            <div className="w-full h-full bg-[var(--surface-elevated)] flex items-center justify-center">
              <span className="text-[12px] font-[family-name:var(--font-mono)] text-[var(--text-muted)]">
                {project.title} Preview
              </span>
            </div>
          )}
        </div>

        {/* Content Footer */}
        <div className="pt-3 border-t border-[var(--border)]/60 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-[20px] sm:text-[24px] text-[var(--text-primary)] leading-[1.1]">
              {project.title}
            </h3>
            <p className="text-[12px] sm:text-[13px] font-[family-name:var(--font-body)] text-[var(--text-muted)] line-clamp-1">
              {project.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]"
            >
              Case Study
              <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                <path d="M1 6H11M11 6L7 2M11 6L7 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--accent-amber)] hover:underline"
              >
                Live Demo
                <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                  <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function WorkPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-10" ref={ref}>
      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-amber)] mb-4 block"
          >
            — SELECTED WORK
          </motion.span>
          <div className="text-display-md">
            <TextReveal stagger delay={200}>
              The proof
            </TextReveal>
            <br />
            <span className="text-accent">
              <TextReveal delay={500}>
                is in the pixels.
              </TextReveal>
            </span>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {works.map((project, i) => (
            <BentoCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex justify-end"
        >
          <Link
            href="/work"
            className="group inline-flex items-center gap-3 text-label text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors duration-300"
          >
            Explore All Work
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="transition-transform duration-300 group-hover:translate-x-2">
              <path d="M1 6H19M19 6L14 1M19 6L14 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
