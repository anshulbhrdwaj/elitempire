"use client";

// Device capability tier. The authoritative decision is made once by the inline
// script in BaseLayout.astro (before first paint) and published as
// <html data-perf="low|high"> so CSS and JS branch off the same signal.

export type PerfTier = "low" | "high";

export function perfTier(): PerfTier {
  if (typeof document === "undefined") return "high";
  return document.documentElement.dataset.perf === "low" ? "low" : "high";
}

export function isLowEnd(): boolean {
  return perfTier() === "low";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// True for touch-first devices, where native scrolling beats a JS scroll loop
// and a custom cursor is meaningless.
export function isCoarsePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(pointer: coarse), (hover: none)").matches;
}
