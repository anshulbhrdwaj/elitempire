"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { works } from "@/lib/works";
import type { CaseStudy } from "@/lib/works";

function WorkCard({ project, index }: { project: CaseStudy; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const rotateX = hovered ? (mousePos.y - 0.5) * -12 : 0;
  const rotateY = hovered ? (mousePos.x - 0.5) * 12 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: (index % 2) * 0.15, ease: [0.76, 0, 0.24, 1] }}
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="relative rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
        animate={{
          rotateX,
          rotateY,
          scale: hovered ? 1.02 : 1,
          boxShadow: hovered
            ? `0 30px 80px rgba(0,0,0,0.5), 0 0 40px ${project.accentColor}15`
            : "0 4px 20px rgba(0,0,0,0.2)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Cover image */}
        <div className="relative h-[260px] sm:h-[320px] md:h-[380px] overflow-hidden">
          <motion.img
            src={project.coverImage}
            alt={`${project.title} — ${project.tagline}`}
            className="w-full h-full object-cover"
            loading="lazy"
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, ${project.accentColor}40 0%, transparent 50%)`,
            }}
          />

          {/* Service tags */}
          <div className="absolute top-4 left-4 flex gap-2">
            {project.services.map((s) => (
              <span
                key={s}
                className="text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full backdrop-blur-sm"
                style={{
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}40`,
                  background: `${project.accentColor}15`,
                }}
              >
                {s}
              </span>
            ))}
          </div>

          {/* Year */}
          <div className="absolute top-4 right-4">
            <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] backdrop-blur-sm px-2 py-1 rounded-full bg-black/30">
              {project.year}
            </span>
          </div>

          {/* Hover results overlay */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: `${project.accentColor}15`, backdropFilter: "blur(2px)" }}
              >
                <div className="flex gap-6">
                  {project.results?.slice(0, 2).map((r) => (
                    <div key={r.metric} className="text-center">
                      <div
                        className="font-[family-name:var(--font-display)] font-bold text-[28px]"
                        style={{ color: project.accentColor }}
                      >
                        {r.value}
                      </div>
                      <div className="text-label text-[var(--text-primary)] mt-1">{r.metric}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3
              className="font-[family-name:var(--font-display)] font-bold text-[var(--text-primary)] leading-tight truncate"
              style={{ fontSize: "clamp(18px, 2vw, 24px)" }}
            >
              {project.title}
            </h3>
            <p className="text-[13px] text-[var(--text-muted)] mt-1 line-clamp-1">{project.tagline}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              Case Study
              <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                <path d="M1 6H11M11 6L7 2M11 6L7 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-3 py-2 rounded-full text-[var(--accent-amber)] hover:opacity-70 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                Live
                <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                  <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Background image that fades in on hover — the "WOW moment"
function BackgroundPreview({ activeProject }: { activeProject: CaseStudy | null }) {
  return (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          key={activeProject.slug}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 pointer-events-none"
          style={{ zIndex: 0 }}
          aria-hidden="true"
        >
          <img
            src={activeProject.coverImage}
            alt=""
            className="w-full h-full object-cover opacity-[0.04] blur-2xl scale-110"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function WorkPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const [hoveredProject, setHoveredProject] = useState<CaseStudy | null>(null);

  // Bento layout: tall + wide alternating
  const layouts = [
    "col-span-12 md:col-span-7",
    "col-span-12 md:col-span-5",
    "col-span-12 md:col-span-5",
    "col-span-12 md:col-span-7",
    "col-span-12 md:col-span-6",
    "col-span-12 md:col-span-6",
  ];

  return (
    <>
      <BackgroundPreview activeProject={hoveredProject} />
      <section
        className="relative py-20 md:py-28 px-4 sm:px-6 md:px-10 border-t border-[var(--border)]"
        style={{ zIndex: 1 }}
        ref={ref}
      >
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="mb-12 md:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-label text-[var(--accent-amber)] mb-4 block"
            >
              — SELECTED WORK
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-display-md"
            >
              The proof is{" "}
              <span className="text-accent">in the pixels.</span>
            </motion.h2>
          </div>

          {/* Bento grid */}
          <div
            className="grid grid-cols-12 gap-3 md:gap-4"
            onMouseLeave={() => setHoveredProject(null)}
          >
            {works.slice(0, 6).map((project, i) => (
              <div
                key={project.slug}
                className={layouts[i] || "col-span-12 md:col-span-6"}
                onMouseEnter={() => setHoveredProject(project)}
              >
                <WorkCard project={project} index={i} />
              </div>
            ))}
          </div>

          {/* View all */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-10 flex justify-end"
          >
            <a
              href="/work"
              className="group inline-flex items-center gap-3 text-label text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors duration-300"
            >
              Explore All Work
              <svg
                width="20"
                height="12"
                viewBox="0 0 20 12"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-2"
              >
                <path
                  d="M1 6H19M19 6L14 1M19 6L14 11"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
