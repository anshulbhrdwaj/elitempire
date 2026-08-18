"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import type { CaseStudy } from "@/lib/works";
import CaseStudyHero from "@/components/work/CaseStudyHero";
import NumberCounter from "@/components/ui/NumberCounter";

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
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[800px] mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-amber)] mb-6 block"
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
      className="py-24 md:py-32 px-6 md:px-10 bg-[var(--surface)] border-t border-b border-[var(--border)]"
    >
      <div className="max-w-[1000px] mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-amber)] mb-12 block"
        >
          THE PROCESS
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
                <p className="text-body-lg">{step.description}</p>
              </div>
            </motion.div>
          ))}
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
      className="py-24 md:py-32 px-6 md:px-10"
      style={{
        background: `linear-gradient(135deg, ${accentColor}08, var(--bg) 60%, ${accentColor}04)`,
      }}
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-label text-[var(--accent-amber)] mb-12 block"
        >
          THE RESULTS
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
              <p className="text-body text-[13px] max-w-[280px] mx-auto">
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
      className="py-24 md:py-32 border-t border-[var(--border)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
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
          <Link
            href={`/work/${project.slug}`}
            className="group inline-block"
          >
            <h2 className="text-display-lg hover:text-[var(--accent-amber)] transition-colors duration-500 mb-4">
              {project.title}
            </h2>
            <p className="text-body-lg">{project.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-label text-[var(--text-muted)] group-hover:text-[var(--accent-amber)] transition-colors duration-300">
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
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
