"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: {
      x: number; y: number;
      ox: number; oy: number;
      vx: number; vy: number;
      r: number; alpha: number; baseAlpha: number;
    }[] = [];

    const INTERACTION_RADIUS = 150;
    const PUSH_FORCE = 8;
    const RETURN_SPEED = 0.03;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const init = () => {
      const count = Math.min(80, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 10000));
      particles = Array.from({ length: count }, () => {
        const x = Math.random() * canvas.offsetWidth;
        const y = Math.random() * canvas.offsetHeight;
        const baseAlpha = Math.random() * 0.4 + 0.1;
        return { x, y, ox: x, oy: y, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.8 + 0.5, alpha: baseAlpha, baseAlpha };
      });
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const mx = mouse.current.x;
      const my = mouse.current.y;

      particles.forEach((p) => {
        p.ox += p.vx;
        p.oy += p.vy;
        if (p.ox < 0 || p.ox > w) p.vx *= -1;
        if (p.oy < 0 || p.oy > h) p.vy *= -1;
        p.ox = Math.max(0, Math.min(w, p.ox));
        p.oy = Math.max(0, Math.min(h, p.oy));

        const dx = p.ox - mx;
        const dy = p.oy - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < INTERACTION_RADIUS && dist > 0) {
          const force = (1 - dist / INTERACTION_RADIUS) * PUSH_FORCE;
          const angle = Math.atan2(dy, dx);
          p.x += (p.ox + Math.cos(angle) * force - p.x) * 0.15;
          p.y += (p.oy + Math.sin(angle) * force - p.y) * 0.15;
          p.alpha += (Math.min(p.baseAlpha + 0.5, 0.9) - p.alpha) * 0.1;
        } else {
          p.x += (p.ox - p.x) * RETURN_SPEED;
          p.y += (p.oy - p.y) * RETURN_SPEED;
          p.alpha += (p.baseAlpha - p.alpha) * 0.05;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(153, 121, 80, ${p.alpha})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            const midX = (particles[i].x + particles[j].x) / 2;
            const midY = (particles[i].y + particles[j].y) / 2;
            const mDist = Math.sqrt((midX - mx) ** 2 + (midY - my) ** 2);
            const cursorBoost = mDist < INTERACTION_RADIUS ? 0.12 * (1 - mDist / INTERACTION_RADIUS) : 0;

            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(153, 121, 80, ${(0.08 + cursorBoost) * (1 - d / 140)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const handleMouseLeave = () => { mouse.current = { x: -9999, y: -9999 }; };

    resize();
    init();
    draw();

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", () => { resize(); init(); });

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ pointerEvents: "auto" }} />;
}


import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const { t } = useLanguage();
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-10 pt-28 md:pt-32 overflow-hidden">
      <ParticleCanvas />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(153, 121, 80, 0.08) 0%, transparent 70%)"
      }} />

      <div className="relative z-10 max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-label text-[var(--accent-amber)] mb-6 md:mb-8 block"
        >
          RIA SEKHRI × ANSHUL BHARDWAJ
        </motion.span>

        {/* SEO H1 — visually hidden, keyword-rich for crawlers */}
        <h1 className="sr-only">
          Elitempire — Custom Web Application &amp; SaaS Development Studio | Hire Full-Stack Developers
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="text-display-xl mb-6"
          role="presentation"
        >
          <span className="block text-[0.55em] sm:text-[0.6em] md:text-[0.65em] font-medium tracking-tight text-[var(--text-primary)]/90 mb-1 sm:mb-2">
            Elite is not a title,
          </span>
          <span className="text-accent block">But a Standard.</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-body-lg max-w-lg mx-auto mb-10"
        >
          {t("hero.subtitle", "You have a problem that needs solving. We write the code that solves it — and ship it before your deadline becomes a crisis.")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton variant="filled" href="/work">
            {t("hero.ctaWork", "View Our Work")}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="ml-1.5">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </MagneticButton>
          <MagneticButton variant="outlined" href="/contact">
            {t("hero.ctaContact", "Get in Touch")}
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute bottom-8 flex flex-col items-center"
      >
        <span className="text-label text-[var(--text-dim)] text-[10px] mb-2">SCROLL</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="animate-scroll-bounce text-[var(--text-dim)]">
          <path d="M8 2V22M8 22L2 16M8 22L14 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
