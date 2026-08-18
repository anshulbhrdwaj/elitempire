"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { CaseStudy } from "@/lib/works";
import IframePreview from "@/components/ui/IframePreview";

interface CaseStudyCardProps {
  project: CaseStudy;
  index: number;
}

export default function CaseStudyCard({ project, index }: CaseStudyCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      <div className="group relative h-[420px] sm:h-[460px] rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border)] hover:border-[var(--accent-amber)]/30 transition-all duration-500 flex flex-col justify-between bg-[var(--surface)] p-3.5 sm:p-5">
        {/* Top Header */}
        <div className="flex items-center justify-between z-10 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] tracking-[0.15em]">
              {String(index + 1).padStart(2, "0")}
            </span>
            {project.services.slice(0, 1).map((service) => (
              <span
                key={service}
                className="text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full"
                style={{
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}25`,
                  background: `${project.accentColor}08`,
                }}
              >
                {service}
              </span>
            ))}
          </div>

          <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-dim)]">
            {project.year}
          </span>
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
        <div className="pt-3 border-t border-[var(--border)]/60 z-10 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-[20px] sm:text-[22px] text-[var(--text-primary)] leading-[1.1]">
              {project.title}
            </h3>
            <p className="text-[12px] font-[family-name:var(--font-body)] text-[var(--text-muted)] line-clamp-1">
              {project.tagline}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--text-primary)] bg-[var(--bg)] px-3 py-1.5 rounded-full border border-[var(--border)] hover:text-[var(--accent-amber)] transition-colors duration-300"
            >
              Case Study
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--accent-amber)] hover:underline"
              >
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
