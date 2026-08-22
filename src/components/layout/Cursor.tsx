"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { lerp, isTouchDevice } from "@/lib/utils";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const trailPositions = useRef(Array(6).fill({ x: 0, y: 0 }));
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view">("default");
  const [isVisible, setIsVisible] = useState(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    },
    [isVisible]
  );

  useEffect(() => {
    if (isTouchDevice()) return;

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", () => setIsVisible(false));
    document.addEventListener("mouseenter", () => setIsVisible(true));

    const handleHoverIn = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor='pointer']")) setCursorState("hover");
      else if (target.closest("img, video, [data-cursor='view']")) setCursorState("view");
    };
    const handleHoverOut = () => setCursorState("default");

    document.addEventListener("mouseover", handleHoverIn);
    document.addEventListener("mouseout", handleHoverOut);

    let raf: number;
    const animate = () => {
      const { x, y } = mouse.current;

      dotPos.current.x = lerp(dotPos.current.x, x, 0.18);
      dotPos.current.y = lerp(dotPos.current.y, y, 0.18);
      ringPos.current.x = lerp(ringPos.current.x, x, 0.07);
      ringPos.current.y = lerp(ringPos.current.y, y, 0.07);

      // Update trail — each point chases the previous
      const newTrail = [...trailPositions.current];
      newTrail[0] = { x: lerp(newTrail[0].x, x, 0.12), y: lerp(newTrail[0].y, y, 0.12) };
      for (let i = 1; i < newTrail.length; i++) {
        newTrail[i] = {
          x: lerp(newTrail[i].x, newTrail[i - 1].x, 0.55),
          y: lerp(newTrail[i].y, newTrail[i - 1].y, 0.55),
        };
      }
      trailPositions.current = newTrail;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }
      trailRefs.current.forEach((el, i) => {
        if (el) {
          const p = newTrail[i];
          const scale = 1 - (i + 1) * 0.14;
          el.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${scale})`;
          el.style.opacity = String((1 - (i / newTrail.length) * 0.85) * 0.25);
        }
      });

      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleHoverIn);
      document.removeEventListener("mouseout", handleHoverOut);
    };
  }, [handleMouseMove]);

  if (typeof window !== "undefined" && isTouchDevice()) return null;

  return (
    <>
      {/* Trail dots */}
      {Array(6).fill(0).map((_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) trailRefs.current[i] = el; }}
          className="fixed top-0 left-0 pointer-events-none"
          style={{
            zIndex: 999994 + i,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--accent-amber)",
          }}
        />
      ))}

      {/* Main dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[999999] pointer-events-none mix-blend-difference transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
        <div
          className={`rounded-full bg-white transition-all duration-300 ${
            cursorState === "hover" ? "w-1 h-1 opacity-0" : "w-2 h-2"
          }`}
        />
      </div>

      {/* Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[999998] pointer-events-none transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
      >
        <div
          className={`rounded-full transition-all duration-400 flex items-center justify-center ${
            cursorState === "hover"
              ? "w-14 h-14 border border-[var(--accent-amber)] bg-[var(--accent-amber)]/10"
              : cursorState === "view"
              ? "w-20 h-20 border border-[var(--accent-amber)] bg-[var(--accent-amber)]/8"
              : "w-9 h-9 border border-white/25"
          }`}
        />
      </div>
    </>
  );
}
