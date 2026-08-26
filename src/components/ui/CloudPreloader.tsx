"use client";

// ── CloudPreloader
// Full-screen dark preloader that morphs into realistic volumetric clouds
// then scatters them apart to reveal the page below.
// Built with pure canvas + Framer Motion — no external assets needed.

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Cloud parameters
interface CloudBlob {
  x: number;
  y: number;
  rx: number;
  ry: number;
  opacity: number;
  blur: number;
  drift: number;       // horizontal drift direction
  speed: number;       // morph / scatter speed multiplier
  phase: number;       // animation phase offset
  scatterX: number;
  scatterY: number;
}

function generateClouds(W: number, H: number): CloudBlob[] {
  const clouds: CloudBlob[] = [];
  const centerY = H * 0.5;

  // Three prominent cloud layers: foreground, mid, distant
  const layers = [
    { count: 7,  yRange: 0.12, rxMid: W * 0.22, ryMid: H * 0.09, blurMid: 22, opacityMid: 0.92 }, // foreground
    { count: 9,  yRange: 0.16, rxMid: W * 0.16, ryMid: H * 0.07, blurMid: 40, opacityMid: 0.70 }, // mid
    { count: 11, yRange: 0.22, rxMid: W * 0.11, ryMid: H * 0.05, blurMid: 60, opacityMid: 0.45 }, // distant
  ];

  layers.forEach((layer) => {
    for (let i = 0; i < layer.count; i++) {
      const x = (i / (layer.count - 1)) * W + (Math.random() - 0.5) * W * 0.18;
      const y = centerY + (Math.random() - 0.5) * H * layer.yRange;
      const rx = layer.rxMid * (0.55 + Math.random() * 0.9);
      const ry = layer.ryMid * (0.55 + Math.random() * 0.9);
      const drift = Math.random() < 0.5 ? -1 : 1;
      clouds.push({
        x, y, rx, ry,
        opacity: layer.opacityMid * (0.7 + Math.random() * 0.3),
        blur:    layer.blurMid * (0.6 + Math.random() * 0.8),
        drift,
        speed:   0.6 + Math.random() * 0.8,
        phase:   Math.random() * Math.PI * 2,
        scatterX: drift * (W * 0.45 + Math.random() * W * 0.55),
        scatterY: (Math.random() - 0.5) * H * 0.55,
      });
    }
  });

  return clouds;
}

function drawCloud(
  ctx: CanvasRenderingContext2D,
  blob: CloudBlob,
  t: number,          // global time (s)
  scatter: number,    // 0→1 scatter progress
  phase: "build" | "hold" | "scatter"
) {
  const breathe = Math.sin(t * blob.speed + blob.phase) * 0.02;
  const sway = Math.sin(t * blob.speed * 0.6 + blob.phase) * 6;

  const px = blob.x + sway + blob.scatterX * scatter;
  const py = blob.y + blob.scatterY * scatter;
  const rx = blob.rx * (1 + breathe);
  const ry = blob.ry * (1 + breathe * 0.5);

  // Opacity: fade in during build, fade out during scatter
  let opacity = blob.opacity;
  if (phase === "scatter") {
    opacity = blob.opacity * Math.max(0, 1 - scatter * 1.4);
  }

  if (opacity <= 0) return;

  ctx.save();
  ctx.filter = `blur(${blob.blur * (1 + scatter * 0.4)}px)`;

  // Volumetric multi-stop radial gradient — warm ivory core → muted gold mid → deep smoke edge
  const grad = ctx.createRadialGradient(
    px, py - ry * 0.18, ry * 0.04,
    px, py, rx * 1.0
  );
  grad.addColorStop(0.00, `rgba(240, 232, 220, ${opacity * 0.96})`);
  grad.addColorStop(0.18, `rgba(218, 207, 190, ${opacity * 0.88})`);
  grad.addColorStop(0.42, `rgba(180, 165, 140, ${opacity * 0.70})`);
  grad.addColorStop(0.72, `rgba(120, 105, 80,  ${opacity * 0.35})`);
  grad.addColorStop(1.00, `rgba(60,  50,  35,  ${opacity * 0.0})`);

  ctx.beginPath();
  ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Second highlight pass — bright crown
  const highlight = ctx.createRadialGradient(
    px - rx * 0.12, py - ry * 0.32, ry * 0.02,
    px - rx * 0.08, py - ry * 0.18, rx * 0.55
  );
  highlight.addColorStop(0.0, `rgba(255, 248, 235, ${opacity * 0.45})`);
  highlight.addColorStop(0.6, `rgba(255, 248, 235, ${opacity * 0.12})`);
  highlight.addColorStop(1.0, `rgba(255, 248, 235, 0)`);

  ctx.beginPath();
  ctx.ellipse(px - rx * 0.08, py - ry * 0.18, rx * 0.7, ry * 0.55, -0.12, 0, Math.PI * 2);
  ctx.fillStyle = highlight;
  ctx.fill();

  ctx.restore();
}

// ── Duration constants (ms)
const LOGO_DUR   = 900;   // how long logo stays at top before clouds build
const BUILD_DUR  = 900;   // clouds assemble
const HOLD_DUR   = 600;   // brief pause fully formed
const SCATTER_DUR= 1000;  // scatter + page reveal
const FADE_DUR   = 500;   // final overlay fade
const TOTAL_DUR  = LOGO_DUR + BUILD_DUR + HOLD_DUR + SCATTER_DUR + FADE_DUR;

export default function CloudPreloader() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const cloudsRef  = useRef<CloudBlob[]>([]);
  const rafRef     = useRef<number>(0);
  const startRef   = useRef<number>(0);

  const [visible, setVisible]     = useState(true);
  const [overlayOpacity, setOverlayOpacity] = useState(1);

  const draw = useCallback((ts: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!startRef.current) startRef.current = ts;
    const elapsed = ts - startRef.current;
    const t = elapsed / 1000; // seconds

    const W = canvas.width;
    const H = canvas.height;

    // Determine phase
    let phase: "build" | "hold" | "scatter" = "build";
    let scatter = 0;

    const buildStart = LOGO_DUR;
    const holdStart  = buildStart + BUILD_DUR;
    const scatterStart = holdStart + HOLD_DUR;

    if (elapsed < buildStart) {
      phase = "build";
    } else if (elapsed < holdStart) {
      phase = "build";
    } else if (elapsed < scatterStart) {
      phase = "hold";
    } else {
      phase = "scatter";
      scatter = Math.min(1, (elapsed - scatterStart) / SCATTER_DUR);
    }

    // Cloud opacity envelope for build-in
    let buildProgress = 1;
    if (elapsed < buildStart) {
      buildProgress = 0;
    } else if (elapsed < holdStart) {
      buildProgress = (elapsed - buildStart) / BUILD_DUR;
      buildProgress = 1 - Math.pow(1 - buildProgress, 3); // ease-out cubic
    }

    // ── Clear
    ctx.clearRect(0, 0, W, H);

    // ── Background: deep dark → very dark smoke (the "night sky" behind clouds)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0,   `rgba(6,6,8,${Math.max(0, 1 - scatter * 1.8)})`);
    bgGrad.addColorStop(0.45, `rgba(12,10,8,${Math.max(0, 1 - scatter * 1.6)})`);
    bgGrad.addColorStop(1,   `rgba(6,6,8,${Math.max(0, 1 - scatter * 2.2)})`);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // ── Warm ambient glow behind clouds
    if (buildProgress > 0) {
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.52, 0, W * 0.5, H * 0.52, W * 0.4);
      glow.addColorStop(0.0, `rgba(200,169,126,${0.08 * buildProgress * (1 - scatter * 1.6)})`);
      glow.addColorStop(0.6, `rgba(200,169,126,${0.04 * buildProgress * (1 - scatter * 1.2)})`);
      glow.addColorStop(1.0, "rgba(200,169,126,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
    }

    // ── Clouds
    if (buildProgress > 0) {
      const activeClouds = cloudsRef.current.map((c) => ({
        ...c,
        opacity: c.opacity * buildProgress,
      }));
      activeClouds.forEach((blob) => drawCloud(ctx, blob, t, scatter, phase));
    }

    // ── Kick off fade + unmount after scatter completes
    if (elapsed >= scatterStart + SCATTER_DUR) {
      const fadeProgress = Math.min(1, (elapsed - scatterStart - SCATTER_DUR) / FADE_DUR);
      setOverlayOpacity(1 - fadeProgress);
      if (fadeProgress >= 1) {
        cancelAnimationFrame(rafRef.current);
        setVisible(false);
        return;
      }
    }

    rafRef.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      cloudsRef.current = generateClouds(canvas.width, canvas.height);
    };

    handleResize();

    // Lock body scroll during preloader
    document.body.style.overflow = "hidden";

    // Start animation loop after one tick so canvas is properly sized
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.body.style.overflow = "";
    };
  }, [draw]);

  // Restore scroll when preloader is done
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="cloud-preloader"
        initial={{ opacity: 1 }}
        animate={{ opacity: overlayOpacity }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed inset-0 z-[9999] pointer-events-all"
        style={{ willChange: "opacity" }}
      >
        {/* Canvas cloud animation */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: "block" }}
        />

        {/* Logo lockup centred */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <motion.img
            src="/logo-clean.png"
            alt="Elitempire"
            className="h-8 sm:h-10 md:h-12 w-auto object-contain"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Subtle progress bar */}
          <motion.div
            className="mt-8 h-[1px] bg-[var(--border-accent)] overflow-hidden rounded-full"
            style={{ width: "clamp(120px, 20vw, 200px)" }}
          >
            <motion.div
              className="h-full bg-[var(--accent)] origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: (LOGO_DUR + BUILD_DUR + HOLD_DUR) / 1000,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
