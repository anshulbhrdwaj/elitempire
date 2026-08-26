"use client";

// ── GSAP Horizontal Pan — Selected Work Showcase
// Awwwards-tier luxury gallery with pinned GSAP horizontal scroll on desktop (>=1024px)
// and an airy, responsive bento grid on mobile (<1024px).

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { works, type CaseStudy } from "@/lib/works";

gsap.registerPlugin(ScrollTrigger);

interface ProjectCardProps {
  project: CaseStudy;
  index: number;
  total: number;
  isDesktopScroll?: boolean;
}

function ProjectCard({ project, index, total, isDesktopScroll = false }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const [showCreds, setShowCreds] = useState(false);
  const primaryResult = project.results?.[0];

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-[24px] sm:rounded-[32px] border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all duration-700 p-5 sm:p-7 bg-[var(--surface-elevated)]/90 backdrop-blur-xl shadow-2xl overflow-hidden ${
        isDesktopScroll
          ? "flex-shrink-0 h-[72vh] max-h-[660px] min-h-[490px] w-[clamp(350px,38vw,540px)]"
          : "w-full min-h-[480px] sm:min-h-[520px]"
      }`}
      style={{
        boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(200, 169, 126, 0.12)",
      }}
    >
      {/* Ambient Radial Accent Glow */}
      <div
        className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[100px]"
        style={{
          backgroundColor: project.accentColor || "var(--accent)",
        }}
      />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-[var(--border)]/80">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-label text-[var(--accent)] text-[10px] sm:text-[11px] font-mono font-bold tracking-widest">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="text-[var(--text-dim)] text-[10px]">•</span>
          <span className="text-label text-[var(--text-muted)] text-[9px] sm:text-[10px] tracking-wider">
            {project.client}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 text-[8px] sm:text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-emerald-400/90 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
          <span className="text-label text-[var(--text-dim)] text-[9px] sm:text-[10px]">
            {project.year}
          </span>
        </div>
      </div>

      {/* Image Showcase Frame */}
      <div className="relative z-10 my-3 sm:my-4 flex-1 w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg)] min-h-[200px] xs:min-h-[220px] sm:min-h-[250px] group/img">
        <img
          src={!imgError && project.coverImage ? project.coverImage : `https://picsum.photos/seed/elitempire-${project.slug}/800/600`}
          alt={project.title}
          width={1376}
          height={768}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-105"
          loading={index < 2 ? "eager" : "lazy"}
          decoding="async"
        />

        {/* Ambient Overlay Gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, rgba(6,6,8,0.75) 0%, transparent 45%, rgba(6,6,8,0.25) 100%)",
          }}
        />

        {/* Key Metric Pill Overlay */}
        {primaryResult && (
          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg)]/90 backdrop-blur-md border border-[var(--border-accent)] shadow-lg">
            <span className="font-[family-name:var(--font-display)] font-bold text-[11px] sm:text-[12px] text-[var(--accent)] tracking-tight">
              {primaryResult.value}
            </span>
            <span className="text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)] uppercase tracking-wider">
              {primaryResult.metric}
            </span>
          </div>
        )}

        {/* Demo Credentials Pill if available */}
        {project.credentials && (
          <div className="absolute top-3 right-3 z-20">
            <button
              onClick={() => setShowCreds(!showCreds)}
              className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--accent)] bg-[var(--bg)]/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-[var(--border-accent)] hover:bg-[var(--accent-dim)] transition-colors cursor-pointer"
            >
              {showCreds ? "Hide Demo Login" : "Demo Login"}
            </button>
            {showCreds && (
              <div className="absolute right-0 top-7 w-64 p-3 rounded-xl bg-[var(--surface-card)] border border-[var(--border-accent)] shadow-2xl text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)] space-y-1 z-30">
                <p className="text-[var(--accent)] font-bold mb-1">{project.credentials.label || "Demo Login"}</p>
                <p><span className="text-[var(--text-dim)]">User:</span> {project.credentials.email}</p>
                <p><span className="text-[var(--text-dim)]">Pass:</span> {project.credentials.password}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content & Service Badges */}
      <div className="relative z-10 flex flex-col gap-2.5 sm:gap-3">
        <div>
          <h3 className="font-[family-name:var(--font-display)] font-bold text-[20px] xs:text-[22px] sm:text-[24px] md:text-[26px] text-[var(--text-primary)] leading-tight tracking-tight group-hover:text-[var(--accent)] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-body text-[12px] sm:text-[13px] text-[var(--text-muted)] line-clamp-2 leading-relaxed mt-1">
            {project.tagline}
          </p>
        </div>

        {/* Services Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.services.map((service) => (
            <span
              key={service}
              className="text-[8px] xs:text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 text-[var(--text-muted)] group-hover:border-[var(--border-accent)] transition-colors"
            >
              {service}
            </span>
          ))}
        </div>

        {/* Actions Footer */}
        <div className="flex items-center justify-between gap-3 pt-3 mt-1 border-t border-[var(--border)]/80">
          <a
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors group/link"
          >
            Case Study
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform duration-300 group-hover/link:translate-x-1">
              <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
            >
              Live Demo
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function HorizontalWork() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  // Detect mobile viewport on mount & resize
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  // GSAP Horizontal Pinned Scroll
  useEffect(() => {
    if (reduce || isMobile || !wrapRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const distance = trackRef.current!.scrollWidth - window.innerWidth;

      gsap.to(trackRef.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const current = Math.min(works.length - 1, Math.floor(self.progress * works.length * 0.999));
            setActiveIdx(current);
          },
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [reduce, isMobile]);

  // Mobile (<1024px) or Reduced Motion View
  if (reduce || isMobile) {
    return (
      <section className="section-pad bg-[var(--bg)]" aria-label="Selected work">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 gap-6 border-b border-[var(--border)] pb-6">
            <div>
              <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] mb-2 block">
                SELECTED CLIENT WORKS
              </span>
              <h2 className="text-display-lg leading-[0.95]">
                The proof is in <span className="text-accent font-[family-name:var(--font-canterbury)] font-normal italic">the pixels.</span>
              </h2>
            </div>
            <a href="/work" className="btn-outlined self-start sm:self-end shrink-0 py-2.5 px-6 text-[10px]">
              All Case Studies
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {works.map((p, i) => (
              <ProjectCard
                key={p.slug}
                project={p}
                index={i}
                total={works.length}
                isDesktopScroll={false}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Desktop (>=1024px) Pinned Horizontal Gallery
  return (
    <section ref={wrapRef} className="relative overflow-hidden bg-[var(--bg)]" aria-label="Selected work">
      {/* Header Bar with Counter & Progress Line */}
      <div className="container absolute top-8 sm:top-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none w-full">
        <div className="flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end justify-between"
          >
            <div>
              <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] mb-1.5 block">
                SELECTED CLIENT WORKS
              </span>
              <h2 className="text-display-lg leading-[0.95]">
                The proof is in <span className="text-accent font-[family-name:var(--font-canterbury)] font-normal italic">the pixels.</span>
              </h2>
            </div>

            <div className="flex items-center gap-6 pointer-events-auto">
              <div className="hidden md:flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                <span className="text-[var(--accent)] font-bold">
                  {String(activeIdx + 1).padStart(2, "0")}
                </span>
                <span className="text-[var(--text-dim)]">/</span>
                <span>{String(works.length).padStart(2, "0")}</span>
              </div>
              <a href="/work" className="btn-outlined py-2.5 px-6 text-[10px]">
                All Case Studies
              </a>
            </div>
          </motion.div>

          {/* Scrub Progress Line */}
          <div className="w-full h-px bg-[var(--border)] relative overflow-hidden">
            <div
              ref={progressRef}
              className="absolute top-0 left-0 h-full w-full bg-[var(--accent)] origin-left scale-x-0 transition-transform duration-75"
            />
          </div>
        </div>
      </div>

      {/* Horizontal Pinned Track */}
      <div
        ref={trackRef}
        className="flex h-[100dvh] items-center gap-6 sm:gap-8 pl-5 sm:pl-8 md:pl-12 lg:pl-16 xl:pl-20 2xl:pl-24 pr-24 pt-24"
      >
        {works.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            total={works.length}
            isDesktopScroll={true}
          />
        ))}
      </div>
    </section>
  );
}
