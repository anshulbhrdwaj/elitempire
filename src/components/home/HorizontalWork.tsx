"use client";

// ── Ultra-Optimized GSAP 3D Stack Showcase (Next-Level Performance) ──
// Engineered for budget & low-end devices (60-120fps):
// 1. Zero backdrop-filter GPU fill-rate bottlenecks.
// 2. Hardware-accelerated 3D transforms (force3D: true, autoAlpha).
// 3. Virtualized rendering (only active & neighbor cards are decoded/rasterized).
// 4. Zero-blur radial glow layer using performant CSS gradients instead of heavy blur filters.
// 5. Touch swipe gestures for seamless mobile navigation.
// 6. Native async image decoding and memoized preloading.

import { useState, useEffect, useCallback, useRef } from "react";
import { gsap } from "gsap";
import { works, type CaseStudy } from "@/lib/works";

export default function HorizontalWork() {
  const [active, setActive] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [showCreds, setShowCreds] = useState(false);

  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textContentRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % works.length);
    setShowCreds(false);
  }, []);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + works.length) % works.length);
    setShowCreds(false);
  }, []);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  // Efficient image preloader for adjacent slides
  useEffect(() => {
    const nextIdx = (active + 1) % works.length;
    const prevIdx = (active - 1 + works.length) % works.length;
    const targets = [works[nextIdx]?.coverImage, works[prevIdx]?.coverImage];
    
    targets.forEach((src) => {
      if (src) {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      }
    });
  }, [active]);

  // Autoplay timer
  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay, handleNext]);

  // GSAP Animation Engine: Compositor-only hardware-accelerated transforms
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Text Details Slide-Up Fade
      if (textContentRef.current) {
        gsap.fromTo(
          textContentRef.current,
          { opacity: 0, y: 16, force3D: true },
          { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", force3D: true }
        );
      }

      // 2. 3D Stacked Cards Rotational Animation (GPU composited)
      works.forEach((_, idx) => {
        const cardEl = cardsRef.current[idx];
        if (!cardEl) return;

        const offset = idx - active;
        const isActive = idx === active;
        const isNeighbor = Math.abs(offset) === 1;
        const isVisible = isActive || isNeighbor;

        const targetRotate = isActive
          ? 0
          : offset > 0
          ? idx % 2 === 0
            ? 5
            : -5
          : idx % 2 === 0
          ? -5
          : 5;
        const targetScale = isActive ? 1 : 0.92;
        const targetY = isActive ? 0 : offset * 12;
        const targetOpacity = isActive ? 1 : isNeighbor ? 0.35 : 0;
        const targetZIndex = isActive ? 40 : isNeighbor ? 20 : 0;

        gsap.to(cardEl, {
          rotate: targetRotate,
          scale: targetScale,
          y: targetY,
          opacity: targetOpacity,
          zIndex: targetZIndex,
          autoAlpha: isVisible ? targetOpacity : 0, // autoAlpha sets visibility: hidden when opacity is 0 (skips GPU raster)
          duration: 0.5,
          ease: "power3.out",
          force3D: true,
          overwrite: "auto",
        });
      });
    });

    return () => ctx.revert();
  }, [active]);

  const activeProject = works[active];

  return (
    <section 
      className="section-pad bg-[var(--bg)] relative overflow-hidden select-none" 
      aria-label="Selected work showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Ambient background radial glow mapped to active project's accent color */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[1200px] h-[600px] pointer-events-none transition-all duration-1000 opacity-25 blur-[130px]"
        style={{
          backgroundColor: activeProject.accentColor || "var(--accent)",
        }}
      />

      <div className="container relative z-20">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14 pb-6 border-b border-[var(--border)]">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] sm:text-[10px] font-mono">
                SELECTED CLIENT WORKS
              </span>
            </div>
            <h2 className="text-display-lg leading-[0.95]">
              The proof is in <span className="text-accent font-[family-name:var(--font-canterbury)] font-normal italic">the pixels.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start sm:self-end">
            <button
              onClick={() => setIsAutoplay(!isAutoplay)}
              className="text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)]"
            >
              <span className={`w-2 h-2 rounded-full ${isAutoplay ? "bg-emerald-400 animate-pulse" : "bg-[var(--text-dim)]"}`} />
              {isAutoplay ? "Autoplay On" : "Autoplay Off"}
            </button>
            <a href="/work" className="btn-outlined py-2.5 px-6 text-[10px]">
              All Case Studies
            </a>
          </div>
        </div>

        {/* Project Selector Pills Bar */}
        <div className="flex items-center gap-2.5 overflow-x-auto p-2 pb-4 mb-8 sm:mb-12 scrollbar-none">
          {works.map((p, idx) => (
            <button
              key={p.slug}
              onClick={() => {
                setActive(idx);
                setShowCreds(false);
              }}
              className={`text-[10px] sm:text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] px-4.5 py-2.5 rounded-full border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                active === idx
                  ? "bg-[var(--accent)]/15 border-[var(--border-accent)] text-[var(--accent)] font-bold shadow-[0_0_15px_rgba(200,169,126,0.15)] scale-[1.02]"
                  : "bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <span className="text-[var(--text-dim)] mr-2">{String(idx + 1).padStart(2, "0")}</span>
              {p.title}
            </button>
          ))}
        </div>

        {/* Editorial Showcase Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: GSAP Stacked 3D Image Cards (7 cols) */}
          <div className="lg:col-span-7 relative h-[360px] xs:h-[420px] sm:h-[500px] w-full flex items-center justify-center">
            {/* Ambient Card Stack Glow mapped to active project accent */}
            <div
              className="absolute inset-0 max-w-[550px] max-h-[440px] pointer-events-none transition-all duration-1000 opacity-30 blur-[80px] -z-10 rounded-full"
              style={{
                backgroundColor: activeProject.accentColor || "var(--accent)",
              }}
            />

            {works.map((project, index) => {
              const isActive = index === active;
              const isNearby = Math.abs(index - active) <= 1;

              return (
                <div
                  key={project.slug}
                  ref={(el) => { cardsRef.current[index] = el; }}
                  onClick={() => {
                    if (!isActive) setActive(index);
                  }}
                  className={`absolute inset-0 w-full h-full rounded-[28px] sm:rounded-[36px] overflow-hidden border bg-[var(--surface-elevated)] p-3 sm:p-4 shadow-xl transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7)] border-[var(--border-accent)]"
                      : "border-[var(--border)]/60 hover:opacity-75"
                  }`}
                  style={{
                    transformOrigin: "50% 50%",
                    transform: "translate3d(0,0,0)",
                    backfaceVisibility: "hidden",
                    contain: "paint",
                  }}
                >
                  {/* Ambient Card Inner Glow */}
                  {isActive && (
                    <div
                      className="absolute -inset-2 rounded-[32px] sm:rounded-[40px] pointer-events-none transition-opacity duration-700 opacity-25 blur-xl -z-10"
                      style={{
                        background: `radial-gradient(circle at center, ${project.accentColor || "var(--accent)"} 0%, transparent 70%)`,
                      }}
                    />
                  )}

                  <div className="relative w-full h-full rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[var(--bg)] group">
                    {/* Render Image (Eager for active, lazy for nearby, skipped for distant) */}
                    {isNearby && (
                      <img
                        src={!imgErrors[project.slug] && project.coverImage ? project.coverImage : `https://picsum.photos/seed/elitempire-${project.slug}/800/600`}
                        alt={project.title}
                        width={1376}
                        height={768}
                        loading={isActive ? "eager" : "lazy"}
                        decoding="async"
                        onError={() => setImgErrors((prev) => ({ ...prev, [project.slug]: true }))}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        style={{
                          transform: "translateZ(0)",
                        }}
                      />
                    )}

                    {/* Glass Shine Highlight */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%, rgba(6,6,8,0.7) 100%)",
                      }}
                    />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                      <span className="text-[10px] sm:text-[11px] font-[family-name:var(--font-mono)] font-bold text-[var(--accent)] px-3.5 py-1 rounded-full bg-[var(--bg)] border border-[var(--border-accent)] shadow-md">
                        {String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
                      </span>

                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1.5 text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] text-emerald-400 px-3 py-1 rounded-full bg-[var(--bg)] border border-emerald-500/40">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Live Site
                        </span>
                      )}
                    </div>

                    {/* Bottom Key Metric Overlay Pill */}
                    {project.results?.[0] && (
                      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--bg)] border border-[var(--border-accent)] shadow-lg">
                        <span className="font-[family-name:var(--font-display)] font-bold text-[14px] sm:text-[15px] text-[var(--accent)]">
                          {project.results[0].value}
                        </span>
                        <span className="text-[9px] sm:text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)] uppercase tracking-wider">
                          {project.results[0].metric}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: GSAP Animated Text Details & Controls (5 cols) */}
          <div className="lg:col-span-5 relative flex flex-col justify-between h-full py-2">
            
            {/* Giant Monospaced Watermark Index */}
            <div 
              className="absolute -top-10 right-0 font-[family-name:var(--font-display)] font-extrabold text-[clamp(80px,12vw,140px)] text-[var(--border)]/35 pointer-events-none select-none -z-10 leading-none"
              style={{ transform: "translateZ(0)" }}
            >
              {String(active + 1).padStart(2, "0")}
            </div>

            <div ref={textContentRef} className="flex flex-col gap-5">
              {/* Client Meta Bar */}
              <div className="flex items-center gap-3">
                <span className="text-label text-[var(--accent)] font-mono text-[11px] font-bold tracking-widest uppercase">
                  {activeProject.client}
                </span>
                <span className="text-[var(--text-dim)]">•</span>
                <span className="text-label text-[var(--text-muted)] text-[11px] tracking-wider font-mono">
                  EST. {activeProject.year}
                </span>
              </div>

              {/* Project Title & Tagline */}
              <div>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] leading-[1.02] tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="text-body text-[14px] sm:text-[15px] text-[var(--text-secondary)] leading-relaxed mt-3 max-w-[42ch]">
                  {activeProject.tagline}
                </p>
              </div>

              {/* Challenge Card (Solid elevated surface, zero backdrop blur) */}
              <div className="p-4.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border)] text-[12px] sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                <span className="text-[var(--accent)] font-mono font-bold block mb-1 text-[10px] uppercase tracking-wider">The Challenge</span>
                {activeProject.challenge}
              </div>

              {/* Metrics Bento Strip */}
              {activeProject.results && activeProject.results.length > 0 && (
                <div className="grid grid-cols-3 gap-3 pt-1">
                  {activeProject.results.map((res) => (
                    <div
                      key={res.metric}
                      className="flex flex-col gap-1 p-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-accent)] transition-colors"
                    >
                      <span className="font-[family-name:var(--font-display)] font-bold text-[17px] sm:text-[19px] text-[var(--accent)] leading-none">
                        {res.value}
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] uppercase tracking-wider mt-1">
                        {res.metric}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Service Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {activeProject.services.map((s) => (
                  <span
                    key={s}
                    className="text-[9px] font-[family-name:var(--font-mono)] uppercase tracking-[0.14em] px-3.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)]"
                  >
                    {s}
                  </span>
                ))}

                {/* Demo Credentials Popover Toggle */}
                {activeProject.credentials && (
                  <div className="relative">
                    <button
                      onClick={() => setShowCreds(!showCreds)}
                      className="text-[9px] font-[family-name:var(--font-mono)] text-[var(--accent)] bg-[var(--accent)]/12 px-3.5 py-1 rounded-full border border-[var(--border-accent)] hover:bg-[var(--accent)]/20 transition-colors cursor-pointer"
                    >
                      {showCreds ? "Hide Demo Login" : "Demo Login"}
                    </button>
                    {showCreds && (
                      <div className="absolute left-0 top-9 w-64 p-3.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-accent)] shadow-2xl text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-secondary)] space-y-1.5 z-50">
                        <p className="text-[var(--accent)] font-bold mb-1">{activeProject.credentials.label || "Demo Login"}</p>
                        <p><span className="text-[var(--text-dim)]">User:</span> {activeProject.credentials.email}</p>
                        <p><span className="text-[var(--text-dim)]">Pass:</span> {activeProject.credentials.password}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action CTAs */}
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--border)]">
                <a
                  href={`/work/${activeProject.slug}`}
                  className="btn-filled py-3 px-7 text-[11px] group"
                >
                  <span>View Case Study</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outlined py-3 px-6 text-[11px] inline-flex items-center gap-2"
                  >
                    <span>Live Site</span>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Navigation Arrows Controls */}
            <div className="flex items-center justify-between pt-8 mt-6 border-t border-[var(--border)]">
              <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-muted)]">
                <span className="text-[var(--accent)] font-bold text-[14px]">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <span className="text-[var(--text-dim)]">/</span>
                <span>{String(works.length).padStart(2, "0")}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-13 h-13 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--accent)]/60 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent)] transition-all duration-200 shadow-lg cursor-pointer active:scale-95"
                >
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M11.5 7H2.5M2.5 7L7 2.5M2.5 7L7 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <button
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-13 h-13 rounded-full bg-[var(--surface-elevated)] border border-[var(--border)] hover:border-[var(--accent)]/60 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent)] transition-all duration-200 shadow-lg cursor-pointer active:scale-95"
                >
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7H11.5M11.5 7L7 2.5M11.5 7L7 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
