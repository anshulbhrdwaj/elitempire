"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const lines = [
  { text: "WE BUILD THE", delay: 0.35 },
  { text: "DIGITAL", delay: 0.48 },
];

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<HTMLDivElement>(null);

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (meshRef.current) {
        meshRef.current.style.transform = `translateY(${y * 0.25}px)`;
      }
      if (scrollRef.current) {
        scrollRef.current.style.opacity = String(Math.max(0, 1 - y / 180));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16">
      {/* ── BACKGROUND MESH ───────────────────────────────── */}
      <div ref={meshRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Deep base */}
        <div className="absolute inset-0 bg-[var(--bg)]" />

        {/* Radial amber glow — top right */}
        <div
          className="absolute -top-40 -right-40 w-[900px] h-[900px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle, #997950 0%, transparent 65%)",
          }}
        />
        {/* Deep blue glow — bottom left */}
        <div
          className="absolute -bottom-60 -left-32 w-[700px] h-[700px] rounded-full opacity-[0.06]"
          style={{
            background: "radial-gradient(circle, #5C2C06 0%, transparent 65%)",
          }}
        />
        {/* Center soft glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-[0.04]"
          style={{
            background: "radial-gradient(ellipse, #997950 0%, transparent 70%)",
          }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Horizontal scan lines */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, var(--accent-amber) 0px, transparent 1px, transparent 80px)",
          }}
        />
      </div>

      {/* ── FLOATING BADGE ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative z-10 flex justify-center mb-10 md:mb-12"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[var(--accent-amber)]/30 bg-[var(--accent-amber)]/6 backdrop-blur-sm">
          {/* <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-glow" /> */}
          <span className="text-label text-[var(--accent-amber)] tracking-[0.22em] text-[10px]">
            ELITE IS NOT A TITLE, BUT A STANDARD
          </span>
        </div>
      </motion.div>

      {/* ── HEADLINE ──────────────────────────────────────── */}
      <div className="relative z-10 px-6 md:px-10 text-center">
        {/* SEO H1 hidden */}
        <h1 className="sr-only">
          Elitempire — Custom Web Application &amp; SaaS Development Studio
        </h1>

        <div
          className="font-[family-name:var(--font-display)] font-bold leading-[0.88] tracking-[-0.03em]"
          style={{ fontSize: "clamp(48px, 10vw, 148px)" }}
          role="presentation"
          aria-hidden="true"
        >
          {/* Line 1 + 2 */}
          {lines.map(({ text, delay }) => (
            <div key={text} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, delay, ease: [0.76, 0, 0.24, 1] }}
              >
                {text}
              </motion.div>
            </div>
          ))}

          {/* Accent line — Canterbury italic */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.95, delay: 0.61, ease: [0.76, 0, 0.24, 1] }}
              className="text-[var(--accent-amber)] font-[family-name:var(--font-accent-display)] font-normal italic"
            >
              Architecture
            </motion.div>
          </div>

          {/* Line 4 */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.95, delay: 0.74, ease: [0.76, 0, 0.24, 1] }}
              className="text-[var(--text-primary)]"
            >
              PEOPLE DEPEND ON.
            </motion.div>
          </div>
        </div>

        {/* ── SUB + CTAs ────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="text-body-lg text-[var(--text-muted)] max-w-md mx-auto mt-8 mb-10"
        >
          Apps · SaaS · Software · Systems — built by Ria &amp; Anshul
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.22 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton variant="primary" href="#inquiry" size="lg">
            <span>Start a Project</span>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="ml-2">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </MagneticButton>
          <MagneticButton variant="ghost" href="/work" size="lg">
            <span>View Our Work</span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* ── FLOATING PROOF CARDS ──────────────────────────── */}
      {/* Left card — live project badge */}
      <motion.div
        initial={{ opacity: 0, x: -30, rotate: -3 }}
        animate={{ opacity: 1, x: 0, rotate: -2 }}
        transition={{ duration: 0.9, delay: 1.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute left-3 sm:left-6 lg:left-[4%] xl:left-[6%] top-[38%] -translate-y-1/2 z-20 hidden lg:block"
      >
        <div className="animate-float">
          <div className="glass rounded-2xl p-4 w-[200px] shadow-2xl shadow-black/40 border border-[var(--accent-amber)]/20 backdrop-blur-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              <span className="text-label text-emerald-400 text-[9px]">LIVE PROJECT</span>
            </div>
            <p className="text-[11px] font-[family-name:var(--font-display)] font-semibold text-[var(--text-primary)] mb-1">
              Your Platform
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[var(--text-dim)] font-[family-name:var(--font-mono)]">
                CVR
              </span>
              <span className="text-[var(--accent-amber)] font-[family-name:var(--font-mono)] font-bold text-[13px]">
                +4× ↑
              </span>
            </div>
            <div className="mt-2.5 h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
              <motion.div
                initial={{ width: "20%" }}
                animate={{ width: "80%" }}
                transition={{ duration: 2, delay: 2, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent-amber)] to-amber-300"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right card — tech stack / sprint tracker */}
      <motion.div
        initial={{ opacity: 0, x: 30, rotate: 3 }}
        animate={{ opacity: 1, x: 0, rotate: 2 }}
        transition={{ duration: 0.9, delay: 1.65, ease: [0.34, 1.56, 0.64, 1] }}
        className="absolute right-3 sm:right-6 lg:right-[4%] xl:right-[6%] top-[38%] -translate-y-1/2 z-20 hidden lg:block"
      >
        <div className="animate-float" style={{ animationDelay: "1s" }}>
          <div className="glass rounded-2xl p-4 w-[190px] shadow-2xl shadow-black/40 border border-[var(--accent-amber)]/20 backdrop-blur-md">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-amber)]" />
              <span className="text-label text-[var(--text-dim)] text-[9px]">SPRINT 3 OF 4</span>
            </div>
            <p className="text-[11px] font-[family-name:var(--font-display)] font-semibold text-[var(--text-primary)] mb-2.5">
              SaaS Dashboard
            </p>
            <div className="space-y-1.5">
              {[
                { label: "Design", done: true },
                { label: "Backend API", done: true },
                { label: "Frontend", done: true },
                { label: "QA & Deploy", done: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-sm border flex items-center justify-center ${item.done ? "border-[var(--accent-amber)] bg-[var(--accent-amber)]/20" : "border-[var(--border)]"}`}>
                    {item.done && (
                      <svg width="6" height="5" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="#997950" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-[10px] font-[family-name:var(--font-mono)] ${item.done ? "text-[var(--text-muted)]" : "text-[var(--text-dim)]"}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── SCROLL INDICATOR ──────────────────────────────── */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
      >
        <span className="text-label text-[var(--text-dim)] text-[9px] tracking-[0.25em]">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--accent-amber)] to-transparent animate-scroll-bounce" />
      </div>
    </section>
  );
}
