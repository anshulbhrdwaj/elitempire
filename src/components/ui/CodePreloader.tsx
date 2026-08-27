"use client";

// ── CodePreloader
// Full-screen agency preloader with vertical cascading matrix code streams that
// fade and dissolve out into the website.
//
// Performance notes (this runs before the LCP, so it is the most cost-sensitive
// component on the site):
//  • ~1.35 s total, down from 2.7 s.
//  • No React state is written from the rAF loop. The progress readout, status
//    text, and overlay opacity are pushed straight to the DOM via refs; React
//    commits exactly twice (mount, unmount).
//  • No ctx.shadowBlur. Canvas shadow blur is a per-glyph software blur and was
//    previously applied to the head character of every column, every frame.
//  • Skipped entirely on the low-end tier (which folds in saveData and
//    prefers-reduced-motion). The CSS rule in globals.css hides it before paint
//    so there is no flash; this component then unmounts itself.

import { useEffect, useRef, useState, useCallback } from "react";
import { isLowEnd } from "@/lib/perf";
import { THEME_COLORS } from "@/lib/theme";

const CODE_CHARS = "01{}<>/*=;+$#_&[]~|abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Time milestones in milliseconds
const BOOT_DUR = 450;    // logo + counter
const MATRIX_DUR = 550;  // vertical code matrix cascade
const FADE_DUR = 350;    // dissolve out

interface CodeColumn {
  x: number;
  y: number;
  speed: number;
  chars: string[];
  length: number;
  opacity: number;
}

export default function CodePreloader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const columnsRef = useRef<CodeColumn[]>([]);
  const lastStatus = useRef("INITIALIZING");
  const lastProgress = useRef(-1);

  const [visible, setVisible] = useState(true);

  const initColumns = (width: number, height: number) => {
    const fontSize = 14;
    const step = fontSize * 1.6;
    const colCount = Math.floor(width / step);
    const cols: CodeColumn[] = [];

    for (let i = 0; i < colCount; i++) {
      const length = Math.floor(Math.random() * 20) + 12;
      const chars: string[] = [];
      for (let j = 0; j < length; j++) {
        chars.push(CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]);
      }

      cols.push({
        x: i * step + (width % step) / 2,
        y: Math.random() * -height,
        speed: Math.random() * 8 + 6,
        chars,
        length,
        opacity: Math.random() * 0.5 + 0.5,
      });
    }
    columnsRef.current = cols;
  };

  // Direct DOM writes — cheaper than a setState per frame, and the readout is
  // purely presentational so nothing else needs to react to it.
  const paintReadout = (progress: number, status: string) => {
    if (progress !== lastProgress.current && progressRef.current) {
      progressRef.current.textContent = `${String(progress).padStart(2, "0")}%`;
      lastProgress.current = progress;
    }
    if (status !== lastStatus.current && statusRef.current) {
      statusRef.current.textContent = status;
      lastStatus.current = status;
    }
  };

  const draw = useCallback((ts: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!startRef.current) startRef.current = ts;
    const elapsed = ts - startRef.current;
    const W = canvas.width;
    const H = canvas.height;

    const matrixStart = BOOT_DUR;
    const fadeStart = matrixStart + MATRIX_DUR;
    const totalDuration = fadeStart + FADE_DUR;

    // Progress counter (0 to 100)
    if (elapsed < matrixStart) {
      const p = Math.min(100, Math.floor((elapsed / matrixStart) * 75));
      paintReadout(p, p > 40 ? "COMPILING" : "INITIALIZING");
    } else if (elapsed < fadeStart) {
      const p = Math.min(100, 75 + Math.floor(((elapsed - matrixStart) / MATRIX_DUR) * 25));
      paintReadout(p, p >= 100 ? "READY" : "OPTIMIZING");
    } else {
      paintReadout(100, "READY");
    }

    // ── Deep background with smooth dissolve
    let bgAlpha = 1;
    if (elapsed >= fadeStart) {
      const fadeProgress = (elapsed - fadeStart) / FADE_DUR;
      bgAlpha = Math.max(0, 1 - fadeProgress);
      if (overlayRef.current) overlayRef.current.style.opacity = String(bgAlpha);
    }

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = `rgba(6, 6, 8, ${bgAlpha})`;
    ctx.fillRect(0, 0, W, H);

    // ── Vertical matrix code rain
    if (elapsed >= matrixStart) {
      const isFading = elapsed >= fadeStart;
      const fadeProgress = isFading ? Math.min(1, (elapsed - fadeStart) / FADE_DUR) : 0;
      const streamAlphaMultiplier = isFading ? 1 - fadeProgress : 1;

      ctx.font = '12px "JetBrains Mono", monospace';

      columnsRef.current.forEach((col) => {
        col.y += col.speed;
        if (col.y > H + col.length * 16) {
          col.y = -col.length * 16;
          col.speed = Math.random() * 8 + 6;
        }

        // Randomly mutate character
        if (Math.random() < 0.05) {
          const mutIdx = Math.floor(Math.random() * col.chars.length);
          col.chars[mutIdx] = CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
        }

        for (let j = 0; j < col.length; j++) {
          const charY = col.y + j * 16;
          if (charY < -20 || charY > H + 20) continue;

          const isHead = j === col.length - 1;
          const isNearHead = j >= col.length - 3;
          const alpha = (j / col.length) * col.opacity * Math.max(0, streamAlphaMultiplier);

          // The head glyph reads as "hot" via colour alone — no shadow blur.
          if (isHead) {
            ctx.fillStyle = `rgba(255, 235, 240, ${alpha * 0.95})`;
          } else if (isNearHead) {
            ctx.fillStyle = `rgba(166, 28, 56, ${alpha * 0.85})`;
          } else {
            ctx.fillStyle = `rgba(60, 0, 14, ${alpha * 0.55})`;
          }

          ctx.fillText(col.chars[j], col.x, charY);
        }
      });
    }

    // ── Finish & unmount
    if (elapsed >= totalDuration) {
      if (overlayRef.current) overlayRef.current.style.opacity = "0";
      cancelAnimationFrame(rafRef.current);
      setVisible(false);
      return;
    }

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    // Low-end tier: CSS has already kept this hidden, so just get out of the way.
    if (isLowEnd()) {
      setVisible(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initColumns(canvas.width, canvas.height);

    // Lock body scroll during the preloader. It only lives ~1.35 s, so there is
    // no resize handler — a mid-preloader rotation is not worth the reflow.
    document.body.style.overflow = "hidden";

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.body.style.overflow = "";
    };
  }, [draw]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="code-preloader fixed inset-0 z-[9999] pointer-events-auto select-none overflow-hidden bg-[#060405]"
      style={{ willChange: "opacity", transition: "opacity 120ms linear" }}
      aria-hidden="true"
    >
      {/* Canvas animation layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ display: "block" }} />

      {/* Central HUD / logo */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-6">
        <div className="flex flex-col items-center gap-5">
          <div className="relative">
            {/* Subtle ambient glow behind logo */}
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-50 pointer-events-none"
              style={{ background: `radial-gradient(circle, ${THEME_COLORS.accentBase} 0%, transparent 70%)` }}
            />
            <img
              src="/logo-red-transparent.png"
              alt="Elitempire"
              width={800}
              height={195}
              decoding="async"
              className="h-8 sm:h-10 md:h-12 w-auto object-contain relative z-10"
            />
          </div>

          {/* Monospace telemetry — updated via refs, not React state */}
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-widest text-[var(--accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span ref={statusRef}>INITIALIZING</span>
            <span className="text-[var(--text-dim)]">/</span>
            <span ref={progressRef} className="font-bold text-[var(--text-primary)]">
              00%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
