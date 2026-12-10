"use client";

// ── Footer — Awwwards-tier architectural studio footer
// Refined 12-column responsive layout, crisp typographic hierarchy,
// verified contact routes, subtle ambient glow, and back-to-top interaction.
// Accent: Deep Oxblood (#32000C) / Ruby (#E64A6E) · Dark Theme Locked

import { useLanguage } from "@/context/LanguageContext";
import { THEME_GRADIENTS } from "@/lib/theme";
import { SERVICES_DATA } from "@/lib/services";
import { LOCATIONS_DATA } from "@/lib/locations";
import { INDUSTRIES_DATA } from "@/lib/industries";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const studioLinks = [
    { label: "Selected Work", href: "/work" },
    { label: "Pricing & Retainers", href: "/pricing" },
    { label: "Our Process", href: "/process" },
    { label: "Technology Stack", href: "/stack" },
    { label: "Engineering Blog", href: "/blog" },
    { label: "About Studio", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative border-t border-[var(--border)] bg-[var(--bg)] overflow-hidden"
      aria-label="Site footer"
    >
      {/* ── Ambient background burgundy glow ── */}
      <div
        className="absolute -bottom-28 left-1/2 -translate-x-1/2 w-[700px] h-[280px] pointer-events-none opacity-35"
        style={{
          background: THEME_GRADIENTS.footerAmbientGlow,
          filter: "blur(70px)",
        }}
      />

      {/* ── Main Footer Content ── */}
      <div className="container pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-8 lg:gap-10 items-start">
          {/* ── Column 1: Brand & Studio Mission (3 cols on desktop) ── */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col gap-6">
            <a
              href="/"
              className="inline-block group w-fit"
              aria-label="Elitempire Home"
            >
              <img
                src="/logo-red-transparent.png"
                alt="Elitempire"
                width={800}
                height={195}
                loading="lazy"
                decoding="async"
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
              />
            </a>

            <p className="text-[14px] sm:text-[15px] font-[family-name:var(--font-body)] text-[var(--text-secondary)] leading-relaxed max-w-[36ch]">
              High-performance web applications, scalable SaaS architectures,
              and bespoke software engineering. Built by senior engineers for
              founders who value speed and craft.
            </p>

            {/* Live Availability Status */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] w-fit mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] tracking-wider uppercase">
                {t("nav.available", "Available for new projects")}
              </span>
            </div>
          </div>

          {/* ── Column 2: Commercial Services (3 cols on desktop) ── */}
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-4">
            <span className="text-label text-[var(--accent)] text-[10px] tracking-[0.22em] font-semibold mb-1 block uppercase">
              Services
            </span>
            <div className="flex flex-col gap-2">
              {SERVICES_DATA.map((service) => (
                <a
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="text-[13px] font-[family-name:var(--font-body)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200 py-0.5 w-fit"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 3: Industries & Locations (3 cols on desktop) ── */}
          <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-label text-[var(--accent)] text-[10px] tracking-[0.22em] font-semibold mb-1 block uppercase">
                Industries
              </span>
              <div className="flex flex-col gap-2">
                {INDUSTRIES_DATA.map((ind) => (
                  <a
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="text-[13px] font-[family-name:var(--font-body)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200 py-0.5 w-fit"
                  >
                    {ind.title}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              <span className="text-label text-[var(--accent)] text-[10px] tracking-[0.22em] font-semibold mb-1 block uppercase">
                Locations
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {LOCATIONS_DATA.map((loc) => (
                  <a
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="text-[13px] font-[family-name:var(--font-body)] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200 py-0.5"
                  >
                    {loc.country}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Column 4: Direct Inquiries & Connect (3 cols on desktop) ── */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-3 flex flex-col gap-5">
            <span className="text-label text-[var(--accent)] text-[10px] tracking-[0.22em] font-semibold mb-1 block uppercase">
              Start a Conversation
            </span>

            <div className="flex flex-col gap-2">
              <a
                href="mailto:elitempire.in@gmail.com"
                className="text-[14px] font-[family-name:var(--font-mono)] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2 group w-fit"
              >
                <span>elitempire.in@gmail.com</span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[var(--accent)]"
                >
                  <path
                    d="M1 11L11 1M11 1H4M11 1V8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href="https://wa.me/919257507337?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors w-fit"
              >
                +91 9257507337 (WhatsApp)
              </a>
            </div>

            {/* Social Channels Row */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* GitHub */}
              <a
                href="https://github.com/anshulbhrdwaj"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-elevated)] transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/elitempire-in"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-elevated)] transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.75-.79 1.75-1.76s-.78-1.75-1.75-1.75a1.75 1.75 0 0 0-1.75 1.75c0 .97.78 1.76 1.75 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://x.com/Elitempire_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-elevated)] transition-all duration-300"
                aria-label="Twitter X Profile"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Primary Action Button */}
            <a
              href="/contact"
              className="btn-filled text-[11px] px-6 py-3 w-fit mt-1"
            >
              <span>Start a Project</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M1 6H11M11 6L6 1M11 6L6 11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── Giant Architectural Watermark Signature ── */}
      <div className="relative border-t border-[var(--border)]/70 py-8 sm:py-12 select-none pointer-events-none overflow-hidden text-center">
        <span
          className="font-[family-name:var(--font-display)] font-extrabold text-[clamp(48px,11vw,150px)] tracking-[-0.04em] uppercase leading-none block text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(196, 30, 74, 0.18)",
            letterSpacing: "0.04em",
          }}
        >
          ELITEMPIRE
        </span>
      </div>

      {/* ── Bottom Sub-footer Bar ── */}
      <div className="border-t border-[var(--border)] bg-[var(--surface)]/60">
        <div className="container py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] sm:text-[12px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] text-center sm:text-left">
            &copy; {year} Elitempire Studio. All rights reserved.
          </span>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-[12px] font-[family-name:var(--font-mono)] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]/60" />
              Jaipur &middot; Delhi &middot; Global
            </span>

            <span className="hidden sm:inline-block text-[var(--border)]">
              |
            </span>

            <button
              onClick={scrollToTop}
              className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              aria-label="Scroll to top of page"
            >
              <span>Back to top</span>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M5 9V1M5 1L1 5M5 1L9 5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
