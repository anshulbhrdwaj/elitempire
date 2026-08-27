"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LocationDetail } from "@/lib/locations";
import { SERVICES_DATA } from "@/lib/services";
import { works } from "@/lib/works";
import { THEME_GRADIENTS } from "@/lib/theme";

interface LocationDetailPageProps {
  location: LocationDetail;
}

export default function LocationDetailPage({
  location,
}: LocationDetailPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const locationServices = SERVICES_DATA.filter((s) =>
    location.featuredServices.includes(s.slug),
  );

  const locationWorks = works.filter((w) =>
    location.relevantCaseStudySlugs.includes(w.slug),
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
              <span className="text-[var(--text-muted)]">Locations</span>
            </li>
            <li className="text-[var(--border-hover)]">/</li>
            <li className="text-[var(--accent-light)] font-semibold">
              {location.country} ({location.countryCode})
            </li>
          </ol>
        </nav>

        {/* ── Hero Section ── */}
        <div className="flex flex-col items-start gap-6 border-b border-[var(--border)] pb-14">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium tracking-wider uppercase border border-[var(--border-accent)] bg-[var(--surface-translucent)] text-[var(--accent-light)]">
              {location.regionLabel}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium border border-[var(--border)] bg-[var(--surface-translucent)] text-[var(--text-dim)]">
              Currency: {location.currency.label}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium border border-[var(--border)] bg-[var(--surface-translucent)] text-[var(--text-dim)]">
              Timezone: {location.primaryTimezone}
            </span>
          </div>

          <h1 className="text-display-lg sm:text-[50px] md:text-[60px] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] max-w-[22ch]">
            Software Development Studio for{" "}
            <span className="italic font-normal font-[family-name:var(--font-canterbury)] text-[var(--accent-light)]">
              {location.country}
            </span>
          </h1>

          <p className="text-[17px] sm:text-[20px] text-[var(--text-secondary)] leading-relaxed max-w-[48ch]">
            {location.heroSubhead}
          </p>

          {/* Key Geographic Highlights Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-4 max-w-[900px]">
            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)]">
              <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                Timezone Synchronization
              </span>
              <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                {location.workingOverlapHours}
              </span>
            </div>

            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)]">
              <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                Accepted Invoicing
              </span>
              <span className="text-[13px] font-mono text-[var(--accent-light)]">
                {location.billingMethods.slice(0, 2).join(", ")}
              </span>
            </div>

            <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-translucent)]">
              <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                Compliance Standards
              </span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                {location.complianceStandards.slice(0, 2).join(" • ")}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="/contact" className="btn-filled text-[13px] py-3.5 px-8">
              <span>Schedule Partner Call</span>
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
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>

        {/* ── Value Propositions ── */}
        <section className="py-16 border-b border-[var(--border)]">
          <div className="mb-10">
            <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
              Partnership Advantages
            </span>
            <h2 className="text-display-md text-[28px] sm:text-[36px] font-bold text-[var(--text-primary)]">
              Why {location.country} Founders & Companies Choose Elitempire
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {location.valuePropositions.map((vp, i) => (
              <div
                key={i}
                className="p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)] hover:border-[var(--border-accent)] transition-colors duration-300 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[var(--accent-hover)]/30 border border-[var(--border-accent)] flex items-center justify-center font-mono text-[12px] text-[var(--accent-light)] font-bold">
                    0{i + 1}
                  </span>
                  <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">
                    {vp.title}
                  </h3>
                </div>
                <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed pl-11">
                  {vp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Featured Services for this Geo ── */}
        <section className="py-16 border-b border-[var(--border)]">
          <div className="mb-10">
            <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
              Engineering Catalog
            </span>
            <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
              Popular Services for {location.country}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {locationServices.map((svc) => (
              <a
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-translucent)] hover:border-[var(--border-accent)] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-wider block mb-2">
                    Phase {svc.number}
                  </span>
                  <h3 className="text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {svc.tagline}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--text-dim)]">
                  <span>{svc.timeframe}</span>
                  <span className="text-[var(--accent-light)] font-bold group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── Regional Case Studies ── */}
        {locationWorks.length > 0 && (
          <section className="py-16 border-b border-[var(--border)]">
            <div className="mb-10">
              <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
                Proven Track Record
              </span>
              <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
                Selected Work for Global Teams
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {locationWorks.map((project) => (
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
                  </div>

                  <div className="p-5 flex flex-col gap-2">
                    <span className="text-[11px] font-mono text-[var(--text-dim)] uppercase">
                      {project.client} • {project.year}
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

        {/* ── Localized FAQ Section ── */}
        <section className="py-16 border-b border-[var(--border)]">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center mb-10">
              <span className="text-[11px] font-mono text-[var(--accent-light)] uppercase tracking-widest block mb-2">
                Regional Questions
              </span>
              <h2 className="text-display-md text-[28px] sm:text-[34px] font-bold text-[var(--text-primary)]">
                Frequently Asked in {location.country}
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {location.faqs.map((faq, i) => {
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
            Ready to Build from {location.country}?
          </h2>
          <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">
            Get in touch with our engineering team. We operate on your business
            hours and provide transparent {location.currency.code}{" "}
            fixed-milestone pricing.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="btn-filled text-[13px] py-3.5 px-8">
              <span>Start Project in {location.currency.code}</span>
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
