"use client";

// ── SmoothScroll — Lenis, desktop only.
//
// A JS scroll loop replaces the browser's own GPU-driven scrolling. On desktop
// that buys a nicer feel; on touch devices it costs a main-thread rAF per frame,
// breaks momentum/rubber-banding, and is the first thing to stutter on a cheap
// phone. So: pointer-fine devices only, and never on the low-end tier or under
// prefers-reduced-motion.
//
// ScrollTrigger works unchanged against native scroll, so nothing else needs a
// branch — the only requirement is that we do NOT disable lag smoothing when
// Lenis isn't driving the ticker.

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isCoarsePointer, isLowEnd, prefersReducedMotion } from "@/lib/perf";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children?: React.ReactNode }) {
  useEffect(() => {
    if (isCoarsePointer() || isLowEnd() || prefersReducedMotion()) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    // Lenis is ~15 KB and only ever needed on desktop, so keep it out of the
    // initial bundle graph.
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const updateTicker = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateTicker);
      // Only safe while Lenis owns the scroll position.
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(updateTicker);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return children ? <>{children}</> : null;
}
