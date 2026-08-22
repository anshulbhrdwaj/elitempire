"use client";

import { motion } from "framer-motion";
import type { CaseStudy } from "@/lib/works";
import TextReveal from "@/components/ui/TextReveal";
import IframePreview from "@/components/ui/IframePreview";

export default function CaseStudyHero({ project }: { project: CaseStudy }) {
  return (
    <section className="relative min-h-[80vh] flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${project.accentColor}10, var(--bg) 40%, ${project.accentColor}05)`,
          }}
        />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[var(--bg)] to-transparent" />

        {/* Large accent orb */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.15 }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${project.accentColor}, transparent 60%)`,
            top: "10%",
            right: "10%",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-10 pb-16 md:pb-24 pt-32 max-w-[1400px] mx-auto">
        {/* Back link */}
        <motion.a
          href="/work"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 text-label text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors duration-300 mb-12"
        >
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M15 6H1M1 6L6 1M1 6L6 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Work
        </motion.a>

        {/* Title */}
        <h1 className="text-display-xl mb-6">
          <TextReveal stagger delay={300}>
            {project.title}
          </TextReveal>
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-body-lg max-w-lg mb-10"
        >
          {project.tagline}
        </motion.p>

        {/* Metadata row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap gap-8 md:gap-16 border-t border-[var(--border)] pt-6"
        >
          <div>
            <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
              CLIENT
            </span>
            <span className="text-[14px] font-[family-name:var(--font-display)] text-[var(--text-primary)]">
              {project.client}
            </span>
          </div>
          <div>
            <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
              YEAR
            </span>
            <span className="text-[14px] font-[family-name:var(--font-display)] text-[var(--text-primary)]">
              {project.year}
            </span>
          </div>
          <div>
            <span className="text-label text-[var(--text-dim)] text-[10px] block mb-1">
              SERVICES
            </span>
            <span className="text-[14px] font-[family-name:var(--font-display)] text-[var(--text-primary)]">
              {project.services.join(" · ")}
            </span>
          </div>
        </motion.div>

        {/* Live Website Preview Browser Window */}
        {project.liveUrl && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-12 w-full h-[400px] sm:h-[500px] md:h-[600px]"
          >
            <IframePreview url={project.liveUrl} title={project.title} accentColor={project.accentColor} coverImage={project.coverImage} interactive={true} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
