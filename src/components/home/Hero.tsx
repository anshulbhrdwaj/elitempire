"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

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
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Transforms
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.25], [0, -100]);
  
  const glowOpacity = useTransform(scrollYProgress, [0.05, 0.4], [1, 0]);
  const globeScale = useTransform(scrollYProgress, [0.05, 0.65], [1, 3.6]);
  const globeY = useTransform(scrollYProgress, [0.05, 0.65], [0, -100]);
  
  const eliteOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.7, 0.9], [0, 1, 1, 0]);
  const eliteScale = useTransform(scrollYProgress, [0.35, 0.7], [0.8, 1.1]);
  const eliteY = useTransform(scrollYProgress, [0.35, 0.7], [50, -50]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[300vh] w-full bg-[var(--bg-primary)]"
      aria-label="Hero"
    >
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col items-center justify-center sm:justify-start overflow-hidden pt-0 sm:pt-[15vh] md:pt-[18vh] pb-[60px] sm:pb-0">
      {/* ── SEO H1 — hidden visually, keyword-rich for crawlers ── */}
      <h1 className="sr-only">
        Elitempire — Custom Web Application &amp; SaaS Development Studio | Elite Web Developers for Hire
      </h1>

      {/* ── Background grid ── */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-60" />

      {/* ── Noise overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px",
        }}
      />

      {/* ── Ambient gold glow behind center ── */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[8%] w-[90vw] max-w-[800px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(200,169,126,0.09) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* ── Center Content Block (Moved above the massive 70% globe horizon) ── */}
      <motion.div 
        style={reduce ? {} : { opacity: contentOpacity, y: contentY }}
        className="container relative z-30 w-full flex flex-col items-center text-center max-w-[980px] mx-auto px-4 sm:px-6"
      >

        {/* Studio eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2.5 sm:gap-3 mb-2.5 sm:mb-4"
        >
          <span className="text-label text-[var(--accent)] tracking-[0.22em] text-[9px] sm:text-[10px]">
            ELITEMPIRE STUDIO
          </span>
          <span className="w-5 sm:w-6 h-px bg-[var(--border-accent)]" />
          <span className="text-label text-[var(--text-muted)] text-[9px] sm:text-[10px]">EST. 2023</span>
        </motion.div>

        {/* Giant stacked headline — centered */}
        <div
          className="font-[family-name:var(--font-display)] font-bold text-[clamp(32px,5.8vw,80px)] leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)] mb-3 sm:mb-4 overflow-hidden max-w-[900px]"
          aria-hidden="true"
        >
          {[["We", "Build"], ["Digital", "Empires."]].map((line, li) => (
            <div key={li} className="overflow-hidden pb-0.5">
              <motion.div
                initial={reduce ? false : { y: "110%" }}
                animate={mounted ? { y: 0 } : {}}
                transition={{
                  duration: 1.0,
                  delay: 0.25 + li * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex gap-[0.2em] flex-wrap justify-center items-baseline"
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

        {/* Subtext — centered */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[14px] sm:text-[16px] md:text-body text-[var(--text-secondary)] leading-relaxed max-w-[44ch] mb-5 sm:mb-6 mx-auto"
        >
          {t("hero.subtitle", "You have a vision. We engineer it into a product your users can't put down.")}
        </motion.p>

        {/* CTAs — centered */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 w-full sm:w-auto mb-5 sm:mb-6"
        >
          <a href="/contact" className="btn-filled justify-center text-center group py-3 px-7 text-[11px] sm:text-[12px] w-full sm:w-auto">
            <span>Start a Project</span>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M1 6.5H12M12 6.5L6.5 1M12 6.5L6.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/work" className="btn-outlined justify-center text-center py-3 px-7 text-[11px] sm:text-[12px] w-full sm:w-auto">
            <span>View Our Work</span>
          </a>
        </motion.div>

        {/* Stat strip — centered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2 pt-3 border-t border-[var(--border)] max-w-[500px] mx-auto w-full"
        >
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
        </motion.div>
      </motion.div>

      {/* ── Absolute Bottom-Center Half Globe Horizon ── */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none flex justify-center items-end h-[100dvh] z-10">
        
        {/* Ambient Atmosphere Glow behind Globe Horizon */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[480px] md:w-[680px] lg:w-[860px] h-[160px] sm:h-[240px] md:h-[320px] pointer-events-none rounded-t-full"
          style={{
            opacity: reduce ? 1 : glowOpacity,
            background: "radial-gradient(ellipse at 50% 100%, rgba(200,169,126,0.2) 0%, rgba(200,169,126,0.05) 45%, transparent 75%)",
            filter: "blur(36px)",
          }}
        />

        {/* 3D Half-Globe Container (Top half visible, bottom half submerged below horizon) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={
            reduce
              ? {}
              : {
                  x: "-50%",
                  scale: globeScale,
                  y: globeY,
                  transformOrigin: "center 75%",
                }
          }
          className="pointer-events-auto absolute left-1/2 bottom-[-170px] xs:bottom-[-210px] sm:bottom-[-270px] md:bottom-[-330px] lg:bottom-[-390px] w-[360px] xs:w-[440px] sm:w-[560px] md:w-[680px] lg:w-[800px] aspect-square"
        >
          {mounted && <LazyHeroGlobe />}
        </motion.div>
      </div>

      {/* ── "Entering Elite World" Scroll Text ── */}
      <motion.div
        style={reduce ? { opacity: 0, display: "none" } : { opacity: eliteOpacity, scale: eliteScale, y: eliteY }}
        className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center"
      >
        <h2 className="font-[family-name:var(--font-display)] font-bold text-[clamp(40px,8vw,120px)] leading-[1] tracking-[-0.035em] text-[var(--text-primary)] text-center drop-shadow-2xl">
          Entering<br className="sm:hidden" /> Elite <span className="text-accent">World</span>
        </h2>
      </motion.div>

      {/* ── Founders credit — top right watermark ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.2 }}
        style={reduce ? {} : { opacity: contentOpacity }}
        className="absolute top-20 sm:top-22 right-6 sm:right-10 hidden md:flex items-center gap-2 pointer-events-none z-20"
      >
        <span className="text-label text-[var(--text-muted)] text-[9px]">FOUNDED BY</span>
        <span className="text-label text-[var(--text-primary)] text-[9px] font-medium">ANSHUL BHARDWAJ</span>
        <span className="text-[var(--accent)] text-[9px]">&amp;</span>
        <span className="text-label text-[var(--text-primary)] text-[9px] font-medium">RIA SEKHRI</span>
      </motion.div>
      </div>
    </section>
  );
}
