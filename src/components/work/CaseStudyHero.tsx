"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { CaseStudy } from "@/lib/works";
import TextReveal from "@/components/ui/TextReveal";
import IframePreview from "@/components/ui/IframePreview";

export default function CaseStudyHero({ project }: { project: CaseStudy }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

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

        {/* Credentials / Demo Login Card */}
        {project.credentials && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 p-5 sm:p-6 rounded-2xl bg-[var(--surface-elevated)] border border-[var(--accent-amber)]/30 shadow-xl relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)] animate-pulse-glow" />
                  <span className="text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] text-[var(--accent-amber)] font-bold">
                    {project.credentials.label || "Demo Login Credentials"}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] max-w-xl">
                  {project.credentials.note || "Use these credentials to experience full platform access."}
                </p>
              </div>

              {/* Credential Pills */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {/* ID / Email Pill */}
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] font-[family-name:var(--font-mono)] text-[12px]">
                  <span className="text-[var(--text-dim)] text-[10px] uppercase tracking-wider">ID:</span>
                  <span className="text-[var(--text-primary)] font-semibold">{project.credentials.email}</span>
                  <button
                    onClick={() => copyToClipboard(project.credentials!.email, "email")}
                    className="ml-1 p-1 text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors"
                    title="Copy Email ID"
                    aria-label="Copy Email ID"
                  >
                    {copiedField === "email" ? (
                      <span className="text-[10px] text-[var(--accent-amber)] font-bold">✓ Copied</span>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Password Pill */}
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] font-[family-name:var(--font-mono)] text-[12px]">
                  <span className="text-[var(--text-dim)] text-[10px] uppercase tracking-wider">PASS:</span>
                  <span className="text-[var(--accent-amber)] font-semibold">{project.credentials.password}</span>
                  <button
                    onClick={() => copyToClipboard(project.credentials!.password, "password")}
                    className="ml-1 p-1 text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors"
                    title="Copy Password"
                    aria-label="Copy Password"
                  >
                    {copiedField === "password" ? (
                      <span className="text-[10px] text-[var(--accent-amber)] font-bold">✓ Copied</span>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Live Link Button */}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-amber)] text-[var(--bg)] font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-md shadow-[var(--accent-amber)]/20"
                  >
                    <span>Open App ↗</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Live Website Preview Browser Window */}
        {project.liveUrl && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 sm:mt-12 w-full h-[400px] sm:h-[500px] md:h-[600px]"
          >
            <IframePreview url={project.liveUrl} title={project.title} accentColor={project.accentColor} interactive={true} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
