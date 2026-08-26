"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";
import { globeState, resetGlobeState } from "@/components/3d/globeState";
import { prefersReducedMotion } from "@/lib/perf";

// Lazy-load HeroGlobe (Three.js — heavy, SSR-incompatible)
function LazyHeroGlobe() {
  const [Comp, setComp] = useState<React.ComponentType | null>(null);
  useEffect(() => {
    import("@/components/3d/HeroGlobe").then((m) => setComp(() => m.default));
  }, []);
  if (!Comp) return null;
  return <Comp />;
}

// Counter that animates from 0 to target
function StatCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) { setDisplay(value); return; }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let start = 0;
        const duration = 1400;
        const step = 16;
        const increment = value / (duration / step);
        const timer = setInterval(() => {
          start += increment;
          if (start >= value) { setDisplay(value); clearInterval(timer); }
          else { setDisplay(Math.floor(start)); }
        }, step);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const globeLayerRef = useRef<HTMLDivElement>(null);
  const globeFadeRef = useRef<HTMLDivElement>(null);
  const dragSurfaceRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const eliteRef = useRef<HTMLDivElement>(null);
  const foundersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // 1. Initial Entrance Animation
      if (reduce) {
        gsap.set([".hero-eyebrow", ".hero-subtext", ".hero-ctas", ".hero-stats", foundersRef.current], {
          opacity: 1,
          y: 0,
        });
        gsap.set(".hero-headline-line", { y: 0 });
        // Opacity only — never a transform on the globe layer (see HeroGlobe.tsx).
        gsap.set(globeLayerRef.current, { opacity: 1 });
      } else {
        const introTl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

        introTl
          .fromTo(".hero-eyebrow", { opacity: 0, y: 12 }, { opacity: 1, y: 0, delay: 0.1 })
          .fromTo(".hero-headline-line", { y: "110%" }, { y: 0, stagger: 0.12, duration: 1.1 }, 0.25)
          .fromTo(".hero-subtext", { opacity: 0, y: 16 }, { opacity: 1, y: 0 }, 0.5)
          .fromTo(".hero-ctas", { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.7)
          .fromTo(".hero-stats", { opacity: 0 }, { opacity: 1 }, 0.9)
          // Opacity only — see the layout contract in HeroGlobe.tsx. A transform on
          // the globe layer feeds back into R3F's size measurement.
          .fromTo(globeLayerRef.current, { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.3)
          .fromTo(foundersRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.2);
      }

      if (reduce) return;

      // 2. ScrollTrigger Scrub Timeline
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Fade out main content & move up
      scrollTl.to(contentRef.current, { opacity: 0, y: -100, ease: "power1.inOut", duration: 1 }, 0);
      scrollTl.to(foundersRef.current, { opacity: 0, ease: "power1.inOut", duration: 0.8 }, 0);
      scrollTl.to(glowRef.current, { opacity: 0, ease: "power1.inOut", duration: 1 }, 0);

      // Globe zoom — driven in WebGL, not CSS. globeState.zoom goes 0 -> 1 and
      // HeroGlobe converts it to a world-space scale + Y offset each frame, which
      // keeps the canvas a constant size and the globe exactly centred.
      resetGlobeState();
      scrollTl.to(globeState, { zoom: 1, ease: "none", duration: 2 }, 0.2);

      // Past 70% expansion the globe fades back so the "Entering Elite World"
      // reveal reads cleanly. Position 1.6 is where zoom crosses 0.7 (the zoom
      // tween starts at 0.2 and runs for 2), and it lands exactly on zoom = 1.
      // Opacity is safe here where a transform would not be — it does not affect
      // getBoundingClientRect(), so R3F's canvas measurement is untouched. This
      // fades an inner wrapper so it never fights the intro tween on the layer.
      scrollTl.fromTo(
        globeFadeRef.current,
        { opacity: 1 },
        { opacity: 0.1, ease: "power1.in", duration: 0.6 },
        1.6
      );

      // "Entering Elite World" text sequence
      if (eliteRef.current) {
        scrollTl
          .fromTo(
            eliteRef.current,
            { opacity: 0, scale: 0.85, y: 50 },
            { opacity: 1, scale: 1, y: 0, ease: "power2.out", duration: 1 },
            1.2
          )
          .to(
            eliteRef.current,
            { opacity: 0, scale: 1.1, y: -40, ease: "power2.in", duration: 1 },
            2.5
          );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      resetGlobeState();
    };
  }, []);

  // Globe drag. Listeners live on a dedicated surface over the visible globe cap
  // so the full-viewport canvas never intercepts clicks on the headline or CTAs.
  // pointermove is bound only while dragging rather than permanently on window.
  useEffect(() => {
    const surface = dragSurfaceRef.current;
    if (!surface) return;

    let activeId: number | null = null;
    let prevX = 0;
    let prevY = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== activeId) return;
      globeState.dragDX += e.clientX - prevX;
      globeState.dragDY += e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onUp = (e: PointerEvent) => {
      if (activeId !== null && e.pointerId !== activeId) return;
      activeId = null;
      globeState.dragging = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    const onDown = (e: PointerEvent) => {
      activeId = e.pointerId;
      prevX = e.clientX;
      prevY = e.clientY;
      globeState.dragging = true;
      globeState.velX = 0;
      globeState.velY = 0;
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      window.addEventListener("pointercancel", onUp, { passive: true });
    };

    surface.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      surface.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [mounted]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100dvh] w-full bg-[var(--bg-primary)] overflow-hidden flex flex-col items-center justify-center sm:justify-start pt-0 sm:pt-[15vh] md:pt-[18vh] pb-[60px] sm:pb-0"
      aria-label="Hero"
    >
      {/* ── SEO H1 — hidden visually ── */}
      <h1 className="sr-only">
        Elitempire — Custom Web Application &amp; SaaS Development Studio | Elite Web Developers for Hire
      </h1>

      {/* ── Background grid ── */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-60" />

      {/* ── Ambient burgundy glow behind center ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[8%] w-[90vw] max-w-[800px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(40,0,10,0.75) 0%, rgba(158,27,50,0.1) 45%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* ── Center Content Block ── */}
      <div
        ref={contentRef}
        className="container relative z-30 w-full flex flex-col items-center text-center max-w-[980px] mx-auto px-4 sm:px-6"
      >
        {/* Studio eyebrow */}
        <div className="hero-eyebrow flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4 opacity-0">
          <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] sm:text-[10px]">
            ELITEMPIRE STUDIO
          </span>
          <span className="w-5 sm:w-6 h-px bg-[var(--border-accent)]" />
          <span className="text-label text-[var(--text-muted)] text-[9px] sm:text-[10px]">EST. 2023</span>
        </div>

        {/* Giant stacked headline — centered */}
        <div
          className="font-[family-name:var(--font-display)] font-bold text-[clamp(32px,5.8vw,80px)] leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)] mb-3 sm:mb-4 overflow-hidden max-w-[900px]"
          aria-hidden="true"
        >
          {[["We", "Build"], ["Digital", "Empires."]].map((line, li) => (
            <div key={li} className="overflow-hidden pb-0.5">
              <div className="hero-headline-line flex gap-[0.2em] flex-wrap justify-center items-baseline">
                {line.map((word, wi) => (
                  <span
                    key={wi}
                    className={
                      word === "Empires." ? "text-accent inline-block" : ""
                    }
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Subtext — centered */}
        <p className="hero-subtext text-[14px] sm:text-[16px] md:text-body text-[var(--text-secondary)] leading-relaxed max-w-[44ch] mb-5 sm:mb-6 mx-auto opacity-0">
          {t("hero.subtitle", "You have a vision. We engineer it into a product your users can't put down.")}
        </p>

        {/* CTAs — centered */}
        <div className="hero-ctas flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 w-full sm:w-auto mb-5 sm:mb-6 opacity-0">
          <a href="/contact" className="btn-filled justify-center text-center group py-3 px-7 text-[11px] sm:text-[12px] w-full sm:w-auto">
            <span>Start a Project</span>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M1 6.5H12M12 6.5L6.5 1M12 6.5L6.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/work" className="btn-outlined justify-center text-center py-3 px-7 text-[11px] sm:text-[12px] w-full sm:w-auto">
            <span>View Our Work</span>
          </a>
        </div>

        {/* Stat strip — centered */}
        <div className="hero-stats flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2 pt-3 border-t border-[var(--border)] max-w-[500px] mx-auto w-full opacity-0">
          {[
            { value: 40, suffix: "+", label: "Projects shipped" },
            { value: 3, suffix: " yrs", label: "In business" },
            { value: 98, suffix: "%", label: "Client satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-0.5">
              <span className="font-[family-name:var(--font-display)] text-[18px] sm:text-[21px] font-bold text-[var(--text-primary)] tracking-tight leading-none">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-label text-[var(--text-muted)] text-[8px] sm:text-[9px] tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Globe horizon layer ── */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Ambient atmosphere glow behind the globe horizon */}
        <div
          ref={glowRef}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[480px] md:w-[680px] lg:w-[860px] h-[160px] sm:h-[240px] md:h-[320px] pointer-events-none rounded-t-full"
          style={{
            background: "radial-gradient(ellipse at 50% 100%, rgba(40,0,10,0.92) 0%, rgba(158,27,50,0.18) 45%, transparent 75%)",
            filter: "blur(36px)",
          }}
        />

        {/* Full-viewport, never-transformed WebGL layer. The globe is positioned and
            zoomed in world space, so it stays centred at every scroll position. */}
        <div ref={globeLayerRef} className="absolute inset-0 opacity-0">
          <div ref={globeFadeRef} className="absolute inset-0">
            {mounted && <LazyHeroGlobe />}
          </div>
        </div>
      </div>

      {/* Drag surface — sits over the visible globe cap only, so the canvas above
          can stay pointer-events-none and never swallow CTA clicks. */}
      <div
        ref={dragSurfaceRef}
        className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[240px] sm:h-[300px] md:h-[340px] lg:h-[380px] w-[360px] sm:w-[560px] md:w-[680px] lg:w-[800px] z-20 pointer-events-none sm:pointer-events-auto"
        style={{ cursor: "grab", touchAction: "none" }}
        aria-hidden="true"
      />

      {/* ── "Entering Elite World" Scroll Text ── */}
      <div
        ref={eliteRef}
        className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center opacity-0"
      >
        <h2 className="font-[family-name:var(--font-display)] font-bold text-[clamp(40px,8vw,120px)] leading-[1] tracking-[-0.035em] text-[var(--text-primary)] text-center drop-shadow-2xl">
          Entering<br /><span className="text-accent">The Elite World </span>
        </h2>
      </div>

      {/* ── Founders credit — top right watermark ── */}
      <div
        ref={foundersRef}
        className="absolute top-20 sm:top-22 right-6 sm:right-10 hidden md:flex items-center gap-2 pointer-events-none z-20 opacity-0"
      >
        <span className="text-label text-[var(--text-muted)] text-[9px]">FOUNDED BY</span>
        <span className="text-label text-[var(--text-primary)] text-[9px] font-medium">ANSHUL BHARDWAJ</span>
        <span className="text-[var(--accent)] text-[9px]">&amp;</span>
        <span className="text-label text-[var(--text-primary)] text-[9px] font-medium">RIA SEKHRI</span>
      </div>
    </section>
  );
}
