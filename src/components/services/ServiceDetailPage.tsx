"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ServiceDetail } from "@/lib/services";
import { works } from "@/lib/works";
import { THEME_COLORS, THEME_GRADIENTS } from "@/lib/theme";

interface ServiceDetailPageProps {
  service: ServiceDetail;
}

export default function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const relatedCaseStudies = works.filter((w) =>
    service.relatedWorkSlugs.includes(w.slug),
  );

  return (
    <div className="relative w-full overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] pt-32 pb-24">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[140px] opacity-40"
        style={{ background: THEME_GRADIENTS.heroCenterGlow }}
      />

      <div className="container relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* ── Breadcrumbs ── */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-[12px] text-[var(--text-dim)] font-mono">
            <li>
              <a
                href="/"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                Home
              </a>
            </li>
            <li className="text-[var(--border-hover)]">/</li>
            <li>
              <a
                href="/services"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                Services
              </a>
            </li>
            <li className="text-[var(--border-hover)]">/</li>
            <li className="text-[var(--accent-light)] font-semibold truncate max-w-[200px] sm:max-w-none">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* ── Hero Section ── */}
        <div className="flex flex-col items-start gap-6 border-b border-[var(--border)] pb-14">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium tracking-wider uppercase border border-[var(--border-accent)] bg-[var(--surface-translucent)] text-[var(--accent-light)]">
              {service.heroBadge}
            </span>
            <span className="text-[12px] font-mono text-[var(--text-dim)]">
              Phase {service.number}
            </span>
          </div>

          <h1 className="text-display-lg sm:text-[52px] md:text-[64px] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] max-w-[22ch]">
            {service.title.split(" ")[0]}{" "}
            <span className="italic font-normal font-[family-name:var(--font-canterbury)] text-[var(--accent-light)]">
              {service.title.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <p className="text-[17px] sm:text-[20px] text-[var(--text-secondary)] leading-relaxed max-w-[48ch]">
            {service.tagline}
          </p>

          <p className="text-[14px] sm:text-[15px] text-[var(--text-muted)] leading-relaxed max-w-[65ch]">
            {service.description}
          </p>

          {/* Quick Specs Pill Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-4 max-w-[840px]">
            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)] backdrop-blur-sm">
              <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                Typical Timeline
              </span>
              <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                {service.timeframe}
              </span>
            </div>

            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)] backdrop-blur-sm">
              <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                Target Keyword Intent
              </span>
              <span className="text-[13px] font-mono text-[var(--accent-light)]">
                {service.targetKeyword}
              </span>
            </div>

            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)] backdrop-blur-sm">
              <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                Engagement Model
              </span>
              <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                {service.pricingGuidance}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="/contact" className="btn-filled text-[13px] py-3.5 px-8">
              <span>Book Discovery Sprint</span>
              <svg width="14" height="14" viewBox="0 0 13 13" fill="none">
                <path
                  d="M1 6.5H12M12 6.5L6.5 1M12 6.5L6.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#deliverables"
              className="btn-outlined text-[13px] py-3.5 px-7"
            >
              <span>Explore Deliverables</span>
            </a>
          </div>
        </div>

        {/* ── Capabilities Grid ── */}
        <section
          id="capabilities"
          className="py-16 border-b border-[var(--border)]"
        >
          <div className="mb-10">
            <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
              Engineering Pillars
            </span>
            <h2 className="text-display-md text-[28px] sm:text-[36px] font-bold text-[var(--text-primary)]">
              Core Technical Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap, i) => (
              <div
                key={i}
                className="p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)] hover:border-[var(--border-accent)] transition-colors duration-300 flex flex-col gap-3 group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[var(--accent-hover)]/30 border border-[var(--border-accent)] flex items-center justify-center font-mono text-[12px] text-[var(--accent-light)] font-bold">
                    0{i + 1}
                  </span>
                  <h3 className="text-[18px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed pl-11">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Architecture & Deliverables ── */}
        <section
          id="deliverables"
          className="py-16 border-b border-[var(--border)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Architecture Points */}
            <div>
              <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
                System Design
              </span>
              <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)] mb-6">
                Architectural Standards
              </h2>
              <div className="flex flex-col gap-6">
                {service.architecturePoints.map((arch, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-2 p-5 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)]"
                  >
                    <h3 className="text-[16px] font-bold text-[var(--text-primary)] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent-light)]" />
                      {arch.heading}
                    </h3>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed pl-4">
                      {arch.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div className="p-8 rounded-2xl border border-[var(--border-accent)] bg-gradient-to-br from-[var(--surface-card)] to-[var(--bg-card)]">
              <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
                Scope & Handoff
              </span>
              <h2 className="text-display-md text-[24px] sm:text-[28px] font-bold text-[var(--text-primary)] mb-6">
                Production Deliverables
              </h2>

              <ul className="flex flex-col gap-4">
                {service.deliverables.map((del, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-[14px] text-[var(--text-secondary)]"
                  >
                    <svg
                      className="w-5 h-5 text-[var(--accent-light)] shrink-0 mt-0.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[var(--border)]">
                <a
                  href="/contact"
                  className="btn-filled w-full justify-center text-center py-3 text-[12px]"
                >
                  Request Scope & Timeline Estimate
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Tech Stack Matrix ── */}
        <section className="py-16 border-b border-[var(--border)]">
          <div className="mb-8">
            <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
              Technology Stack
            </span>
            <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
              Tools & Frameworks We Deploy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.techStack.map((stack, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)]"
              >
                <h3 className="text-[15px] font-mono font-semibold text-[var(--accent-light)] uppercase tracking-wider mb-4 border-b border-[var(--border)] pb-2">
                  {stack.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {stack.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[12px] px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-secondary)] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Related Live Case Studies ── */}
        {relatedCaseStudies.length > 0 && (
          <section className="py-16 border-b border-[var(--border)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
                  Topical Evidence
                </span>
                <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
                  Related Production Case Studies
                </h2>
              </div>
              <a
                href="/work"
                className="btn-outlined text-[11px] py-2 px-4 self-start sm:self-auto"
              >
                All Case Studies →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCaseStudies.map((project) => (
                <a
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group block rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)] overflow-hidden hover:border-[var(--border-accent)] transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                      {project.services.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-zinc-300 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 flex flex-col gap-2">
                    <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase">
                      Client: {project.client}
                    </span>
                    <h3 className="text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[13px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* ── FAQ Section (Accordion) ── */}
        <section className="py-16 border-b border-[var(--border)]">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center mb-10">
              <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
                Everything You Need to Know
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {service.faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={i}
                    className="border border-[var(--border)] rounded-xl bg-[var(--surface-translucent)] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-[15px] sm:text-[16px] text-[var(--text-primary)] hover:text-[var(--accent-light)] transition-colors"
                    >
                      <span>{faq.question}</span>
                      <span className="w-6 h-6 rounded-full border border-[var(--border)] flex items-center justify-center font-mono text-[14px] text-[var(--accent-light)] shrink-0">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="px-5 pb-5 text-[14px] text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border)] pt-4"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Final Conversion CTA ── */}
        <div className="mt-16 text-center max-w-[650px] mx-auto flex flex-col items-center gap-6 p-10 sm:p-14 rounded-3xl border border-[var(--border-accent)] bg-[var(--surface-card)]">
          <h2 className="text-display-md text-[28px] sm:text-[36px] font-bold text-[var(--text-primary)]">
            Ready to Build with Senior Engineers?
          </h2>
          <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
            Tell us about your product goals, timeline, and tech stack. We will
            respond within 24 hours with architectural feedback and sprint
            estimates.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="btn-filled text-[13px] py-3.5 px-8">
              <span>Start {service.title} Project</span>
              <svg width="14" height="14" viewBox="0 0 13 13" fill="none">
                <path
                  d="M1 6.5H12M12 6.5L6.5 1M12 6.5L6.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="https://wa.me/919257507337"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outlined text-[13px] py-3.5 px-7"
            >
              <span>WhatsApp Direct Chat</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
