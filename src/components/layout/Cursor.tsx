"use client";

// ── Cursor — custom pointer, hover-capable devices only.
//
// Two changes from the original, both about idle cost:
//  • The touch check now happens in an effect (via matchMedia) rather than in the
//    render body. Branching on device capability during render disagrees with the
//    SSR pass and produced a hydration mismatch; starting disabled and enabling
//    after mount renders identically on both sides.
//  • The rAF loop parks itself once the dot and ring have caught up with the
//    pointer, and is woken by mousemove. Previously it ran at 60 fps forever,
//    lerping values that had already converged.

import { useEffect, useRef, useState } from "react";
import { lerp } from "@/lib/utils";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view" | "hidden">("default");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    let running = false;

    const apply = (el: HTMLDivElement | null, x: number, y: number) => {
      if (el) el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    const animate = () => {
      const { x, y } = mouse.current;

      dotPos.current.x = lerp(dotPos.current.x, x, 0.15);
      dotPos.current.y = lerp(dotPos.current.y, y, 0.15);
      ringPos.current.x = lerp(ringPos.current.x, x, 0.08);
      ringPos.current.y = lerp(ringPos.current.y, y, 0.08);

      const settled =
        Math.abs(dotPos.current.x - x) < 0.1 &&
        Math.abs(dotPos.current.y - y) < 0.1 &&
        Math.abs(ringPos.current.x - x) < 0.1 &&
        Math.abs(ringPos.current.y - y) < 0.1;

      if (settled) {
        dotPos.current = { x, y };
        ringPos.current = { x, y };
      }

      apply(dotRef.current, dotPos.current.x, dotPos.current.y);
      apply(ringRef.current, ringPos.current.x, ringPos.current.y);
      apply(labelRef.current, ringPos.current.x, ringPos.current.y);

      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(animate);
    };

    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setIsVisible(true);
      wake();
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    const handleHoverIn = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor='pointer']")) {
        setCursorState("hover");
      } else if (target.closest("img, video, [data-cursor='view']")) {
        setCursorState("view");
      }
    };

    const handleHoverOut = () => setCursorState("default");

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    document.addEventListener("mouseover", handleHoverIn);
    document.addEventListener("mouseout", handleHoverOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      document.removeEventListener("mouseover", handleHoverIn);
      document.removeEventListener("mouseout", handleHoverOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[999999] pointer-events-none mix-blend-difference transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`rounded-full bg-white transition-all duration-300 ease-[var(--transition)] ${
            cursorState === "hover"
              ? "w-2 h-2 opacity-0"
              : cursorState === "view"
              ? "w-1 h-1 opacity-0"
              : "w-2 h-2"
          }`}
        />
      </div>

      {/* Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[999998] pointer-events-none transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`rounded-full transition-all duration-300 ease-[var(--transition)] flex items-center justify-center ${
            cursorState === "hover"
              ? "w-14 h-14 border border-[var(--accent-amber)] bg-[var(--accent-amber-dim)]"
              : cursorState === "view"
              ? "w-20 h-20 border border-[var(--accent-amber)] bg-[var(--accent-amber-dim)]"
              : "w-9 h-9 border border-white/20"
          }`}
        />
      </div>

      {/* View label */}
      {cursorState === "view" && (
        <div ref={labelRef} className="fixed top-0 left-0 z-[999999] pointer-events-none">
          <span className="text-label text-[var(--accent-amber)] text-[10px]">VIEW</span>
        </div>
      )}
    </>
  );
}
