"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { CaseStudy } from "@/lib/works";
import CaseStudyHero from "@/components/work/CaseStudyHero";

export default function CaseStudyContent({
  project,
  nextProject,
}: {
  project: CaseStudy;
  nextProject?: CaseStudy;
}) {
  return (
    <>
      {/* Hero */}
      <CaseStudyHero project={project} />

      {/* Challenge */}
      <ChallengeSection challenge={project.challenge} />

      {/* Process */}
      <ProcessSection steps={project.process} accentColor={project.accentColor} />

      {/* Technical Architecture & Specs */}
      <TechnicalArchitectureSection project={project} />

      {/* Results */}
      <ResultsSection results={project.results} accentColor={project.accentColor} />

      {/* Next Project */}
      {nextProject && <NextProjectSection project={nextProject} />}
    </>
  );
}

function ChallengeSection({ challenge }: { challenge: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-pad">
      <div className="container max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-light)] mb-6 block"
        >
          THE CHALLENGE
        </motion.span>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-[family-name:var(--font-display)] text-[22px] md:text-[28px] leading-[1.4] text-[var(--text-primary)]"
        >
          {challenge}
        </motion.p>
      </div>
    </section>
  );
}

function ProcessSection({
  steps,
  accentColor,
}: {
  steps: CaseStudy["process"];
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="section-pad bg-[var(--surface)] border-t border-b border-[var(--border)]"
    >
      <div className="container max-w-5xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-light)] mb-12 block"
        >
          ENGINEERING PROCESS
        </motion.span>

        <div className="space-y-16">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10"
            >
              <div className="md:col-span-4">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span className="text-label text-[var(--text-dim)] text-[11px]">
                    STEP {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-[20px] text-[var(--text-primary)]">
                  {step.step}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-body-lg text-[var(--text-secondary)]">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnicalArchitectureSection({ project }: { project: CaseStudy }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-pad border-b border-[var(--border)]">
      <div className="container max-w-5xl">
        <div className="mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-light)] mb-3 block"
          >
            TECHNICAL ARCHITECTURE & SPECIFICATIONS
          </motion.span>
          <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
            How We Engineered {project.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Architecture Highlights & Security */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {project.architectureHighlights && project.architectureHighlights.length > 0 && (
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)]">
                <h3 className="text-[16px] font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-light)]" />
                  Key Architectural Decisions
                </h3>
                <ul className="flex flex-col gap-3">
                  {project.architectureHighlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[14px] text-[var(--text-secondary)] leading-relaxed">
                      <span className="text-[var(--accent-light)] font-bold text-[12px] mt-0.5">✦</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.databaseAndSecurity && (
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)]">
                <h3 className="text-[16px] font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-light)]" />
                  Database & Security Model
                </h3>
                <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                  {project.databaseAndSecurity}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Tech Stack & Core Web Vitals */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {project.technicalStack && project.technicalStack.length > 0 && (
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)]">
                <h3 className="text-[14px] font-mono font-semibold text-[var(--accent-light)] uppercase tracking-wider mb-4 border-b border-[var(--border)] pb-2">
                  Technology Stack
                </h3>
                <div className="flex flex-col gap-4">
                  {project.technicalStack.map((group, idx) => (
                    <div key={idx}>
                      <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase block mb-1.5">
                        {group.category}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.coreWebVitals && (
              <div className="p-6 rounded-2xl border border-[var(--border-accent)] bg-gradient-to-br from-[var(--surface-card)] to-[var(--bg-card)]">
                <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-1">
                  Core Web Vitals & Benchmarks
                </span>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)]/50 text-center">
                    <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase block">LCP</span>
                    <span className="text-[16px] font-bold text-emerald-400 font-mono">{project.coreWebVitals.lcp}</span>
                  </div>
                  <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)]/50 text-center">
                    <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase block">INP / FID</span>
                    <span className="text-[16px] font-bold text-emerald-400 font-mono">{project.coreWebVitals.fidOrInp}</span>
                  </div>
                  <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)]/50 text-center">
                    <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase block">CLS</span>
                    <span className="text-[16px] font-bold text-emerald-400 font-mono">{project.coreWebVitals.cls}</span>
                  </div>
                  <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-primary)]/50 text-center">
                    <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase block">Lighthouse</span>
                    <span className="text-[16px] font-bold text-emerald-400 font-mono">{project.coreWebVitals.lighthouse}/100</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultsSection({
  results,
  accentColor,
}: {
  results: CaseStudy["results"];
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="section-pad"
      style={{
        background: `linear-gradient(135deg, ${accentColor}08, var(--bg) 60%, ${accentColor}04)`,
      }}
    >
      <div className="container">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-light)] mb-12 block"
        >
          THE RESULTS & OUTCOMES
        </motion.span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {results.map((result, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`text-center py-8 ${
                i < results.length - 1
                  ? "md:border-r border-b md:border-b-0 border-[var(--border)]"
                  : ""
              }`}
            >
              <div
                className="text-display-lg mb-2"
                style={{ color: accentColor }}
              >
                {result.value}
              </div>
              <h4 className="font-[family-name:var(--font-display)] font-bold text-[16px] text-[var(--text-primary)] mb-2">
                {result.metric}
              </h4>
              <p className="text-body text-[13px] max-w-[280px] mx-auto text-[var(--text-secondary)]">
                {result.context}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextProjectSection({ project }: { project: CaseStudy }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="section-pad border-t border-[var(--border)]"
    >
      <div className="container text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--text-dim)] mb-6 block"
        >
          NEXT PROJECT
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <a
            href={`/work/${project.slug}`}
            className="group inline-block"
          >
            <h2 className="text-display-lg hover:text-[var(--accent-light)] transition-colors duration-500 mb-4">
              {project.title}
            </h2>
            <p className="text-body-lg text-[var(--text-secondary)]">{project.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-label text-[var(--text-muted)] group-hover:text-[var(--accent-light)] transition-colors duration-300">
              View Project
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M1 8H15M15 8L9 2M15 8L9 14"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
