"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

// Lazy-load HeroGlobe (Three.js — heavy, SSR-incompatible)
// In Astro, we use a dynamic import inside useEffect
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
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) { setDisplay(value); return; }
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
  }, [value, reduce]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  useEffect(() => setMounted(true), []);

  return (
    <section
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* ── SEO H1 — hidden visually, keyword-rich for crawlers ── */}
      <h1 className="sr-only">
        Elitempire — Custom Web Application &amp; SaaS Development Studio | Elite Web Developers for Hire
      </h1>

      {/* ── Background grid ── */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-70" />

      {/* ── Noise overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px",
        }}
      />

      {/* ── Ambient gold glow ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[5%] lg:left-0 lg:translate-x-0 lg:top-[20%] w-[80vw] lg:w-[40vw] h-[80vw] lg:h-[40vw] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(200,169,126,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* ── Main grid: left content + right 3D globe (Globe first on mobile) ── */}
      <div className="container relative z-10 w-full pt-16 sm:pt-20 md:pt-22 lg:pt-20 pb-12 sm:pb-16 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-0 items-center min-h-[75vh] lg:min-h-[80vh]">

          {/* ── 3D Globe: Order 1 on mobile (above), Order 2 on desktop (right) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={mounted ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 relative h-[220px] xs:h-[250px] sm:h-[320px] md:h-[400px] lg:h-[75vh] w-full flex items-center justify-center -my-1 sm:my-0 overflow-visible"
          >
            {/* Ambient orb behind globe */}
            <div
              className="absolute inset-[8%] sm:inset-[15%] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(ellipse, rgba(200,169,126,0.14) 0%, transparent 70%)",
                filter: "blur(32px)",
                animation: "orb-pulse 6s ease-in-out infinite",
                transformOrigin: "50% 50%",
              }}
            />

            {mounted && <LazyHeroGlobe />}
          </motion.div>

          {/* ── Text Content: Order 2 on mobile (below globe), Order 1 on desktop (left) ── */}
          <div className="order-2 lg:order-1 flex flex-col justify-center lg:pr-12">

            {/* Studio eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6 md:mb-8"
            >
              <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] sm:text-[10px]">
                ELITEMPIRE STUDIO
              </span>
              <span className="w-5 sm:w-6 h-px bg-[var(--border-accent)]" />
              <span className="text-label text-[var(--text-muted)] text-[9px] sm:text-[10px]">EST. 2023</span>
            </motion.div>

            {/* Giant stacked headline — max 2 lines, responsive typography */}
            <div
              className="font-[family-name:var(--font-display)] font-bold text-[clamp(34px,8.5vw,90px)] leading-[0.96] tracking-[-0.035em] text-[var(--text-primary)] mb-5 sm:mb-7 overflow-hidden"
              aria-hidden="true"
            >
              {[["We", "Build"], ["Digital", "Empires."]].map((line, li) => (
                <div key={li} className="overflow-hidden pb-1">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    animate={mounted ? { y: 0 } : {}}
                    transition={{
                      duration: 1.0,
                      delay: 0.25 + li * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex gap-[0.2em] flex-wrap items-baseline"
                  >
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
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Subtext — max 20 words */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[14px] sm:text-[16px] md:text-body-lg text-[var(--text-secondary)] leading-relaxed max-w-[40ch] mb-6 sm:mb-8"
            >
              {t("hero.subtitle", "You have a vision. We engineer it into a product your users can't put down.")}
            </motion.p>

            {/* ONE primary CTA + secondary */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <a href="/contact" className="btn-filled justify-center text-center group py-3.5 px-7 text-[11px]">
                <span>Start a Project</span>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
                  <path d="M1 6.5H12M12 6.5L6.5 1M12 6.5L6.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="/work" className="btn-outlined justify-center text-center py-3.5 px-7 text-[11px]">
                <span>View Our Work</span>
              </a>
            </motion.div>

            {/* Mini stat strip — below CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 1.1 }}
              className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 mt-7 sm:mt-10 pt-5 sm:pt-7 border-t border-[var(--border)]"
            >
              {[
                { value: 40, suffix: "+", label: "Projects shipped" },
                { value: 3, suffix: " yrs", label: "In business" },
                { value: 98, suffix: "%", label: "Client satisfaction" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5 sm:gap-1">
                  <span className="font-[family-name:var(--font-display)] text-[20px] sm:text-[23px] font-bold text-[var(--text-primary)] tracking-tight leading-none">
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="text-label text-[var(--text-muted)] text-[9px] sm:text-[10px] tracking-wider">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Founders credit — bottom ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="container absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none z-20"
      >
        <span className="text-label text-[var(--text-muted)] text-[9px]">BY</span>
        <span className="text-label text-[var(--text-primary)] text-[9px] font-medium">ANSHUL BHARDWAJ</span>
        <span className="text-[var(--accent)] text-[9px]">&amp;</span>
        <span className="text-label text-[var(--text-primary)] text-[9px] font-medium">RIA SEKHRI</span>
      </motion.div>
    </section>
  );
}
