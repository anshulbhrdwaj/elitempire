"use client";

import { useEffect, useRef, useState } from "react";
import EliteScene from "@/components/3d/EliteScene";

/**
 * SceneOrchestrator — lives at the page level.
 * Tracks scroll progress and mouse, passes to EliteScene.
 * Detects WebGL support and reduced-motion preference.
 */
export default function SceneOrchestrator() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [webglOk, setWebglOk] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect capabilities
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersReduced);

    const mobile = window.matchMedia("(max-width: 768px)").matches;
    setIsMobile(mobile);

    // WebGL check
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setWebglOk(!!gl);
    } catch {
      setWebglOk(false);
    }

    // Scroll progress
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? scrolled / total : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mouse
    const onMouse = (e: MouseEvent) => {
      setMouseX((e.clientX / window.innerWidth - 0.5) * 2);
      setMouseY((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  if (!webglOk || isMobile || reduced) return null;

  return (
    <EliteScene
      scrollProgress={scrollProgress}
      mouseX={mouseX}
      mouseY={mouseY}
      reduced={reduced}
    />
  );
}
