"use client";

// ── CodePreloader
// Full-screen agency preloader with pure vertical cascading matrix code streams
// that smoothly fade and dissolve out into the website.
// Zero particle blasting.

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CODE_CHARS = "01{}<>/*=;+$#_&[]~|abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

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
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING");
  const [overlayOpacity, setOverlayOpacity] = useState(1);

  // Time milestones in milliseconds
  const BOOT_DUR = 700;    // 0 - 700ms: Logo + counter
  const MATRIX_DUR = 1400; // 700 - 2100ms: Vertical code matrix cascade
  const FADE_DUR = 600;    // 2100 - 2700ms: Smooth fade-out dissolve

  const columnsRef = useRef<CodeColumn[]>([]);

  const initColumns = (width: number, height: number) => {
    const fontSize = 14;
    const colCount = Math.floor(width / (fontSize * 1.6));
    const cols: CodeColumn[] = [];

    for (let i = 0; i < colCount; i++) {
      const length = Math.floor(Math.random() * 20) + 12;
      const chars: string[] = [];
      for (let j = 0; j < length; j++) {
        chars.push(CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]);
      }

      cols.push({
        x: i * (fontSize * 1.6) + (width % (fontSize * 1.6)) / 2,
        y: Math.random() * -height,
        speed: Math.random() * 8 + 6,
        chars,
        length,
        opacity: Math.random() * 0.5 + 0.5,
      });
    }
    columnsRef.current = cols;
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
      setProgress(p);
      setStatusText(p > 40 ? "COMPILING" : "INITIALIZING");
    } else if (elapsed < fadeStart) {
      const p = Math.min(100, 75 + Math.floor(((elapsed - matrixStart) / MATRIX_DUR) * 25));
      setProgress(p);
      setStatusText(p >= 100 ? "READY" : "OPTIMIZING");
    } else {
      setProgress(100);
      setStatusText("READY");
    }

    // ── Clear Canvas
    ctx.clearRect(0, 0, W, H);

    // ── Deep Background with Smooth Dissolve
    let bgAlpha = 1;
    if (elapsed >= fadeStart) {
      const fadeProgress = (elapsed - fadeStart) / FADE_DUR;
      bgAlpha = Math.max(0, 1 - fadeProgress);
      setOverlayOpacity(Math.max(0, 1 - fadeProgress));
    }

    ctx.fillStyle = `rgba(6, 6, 8, ${bgAlpha})`;
    ctx.fillRect(0, 0, W, H);

    // ── Vertical Matrix Code Rain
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

          if (isHead) {
            ctx.fillStyle = `rgba(255, 248, 235, ${alpha * 0.95})`;
            ctx.shadowColor = "#C8A97E";
            ctx.shadowBlur = 8;
          } else if (isNearHead) {
            ctx.fillStyle = `rgba(200, 169, 126, ${alpha * 0.85})`;
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = `rgba(140, 120, 95, ${alpha * 0.45})`;
            ctx.shadowBlur = 0;
          }

          ctx.fillText(col.chars[j], col.x, charY);
        }
      });
      ctx.shadowBlur = 0;
    }

    // ── Finish & Unmount
    if (elapsed >= totalDuration) {
      setOverlayOpacity(0);
      cancelAnimationFrame(rafRef.current);
      setVisible(false);
      return;
    }

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initColumns(canvas.width, canvas.height);
    };

    handleResize();

    // Lock body scroll during preloader
    document.body.style.overflow = "hidden";

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.body.style.overflow = "";
    };
  }, [draw]);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="code-preloader"
        initial={{ opacity: 1 }}
        animate={{ opacity: overlayOpacity }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed inset-0 z-[9999] pointer-events-all select-none overflow-hidden bg-[#060608]"
        style={{ willChange: "opacity" }}
      >
        {/* Canvas animation layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: "block" }}
        />

        {/* Central HUD / Logo Container */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative">
              {/* Subtle ambient glow behind logo */}
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40 pointer-events-none"
                style={{ background: "radial-gradient(circle, #C8A97E 0%, transparent 70%)" }}
              />
              <img
                src="/logo-clean.png"
                alt="Elitempire"
                className="h-8 sm:h-10 md:h-12 w-auto object-contain relative z-10"
              />
            </div>

            {/* Clean Monospace Telemetry */}
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-widest text-[var(--accent)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>{statusText}</span>
              <span className="text-[var(--text-dim)]">/</span>
              <span className="font-bold text-[var(--text-primary)]">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
