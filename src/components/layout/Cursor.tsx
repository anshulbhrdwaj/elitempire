"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { lerp, isTouchDevice } from "@/lib/utils";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view" | "hidden">("default");
  const [isVisible, setIsVisible] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouse.current = { x: e.clientX, y: e.clientY };
    if (!isVisible) setIsVisible(true);
  }, [isVisible]);

  useEffect(() => {
    if (isTouchDevice()) return;

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", () => setIsVisible(false));
    document.addEventListener("mouseenter", () => setIsVisible(true));

    // Detect hover targets
    const handleHoverIn = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-cursor='pointer']")) {
        setCursorState("hover");
      } else if (target.closest("img, video, [data-cursor='view']")) {
        setCursorState("view");
      }
    };

    const handleHoverOut = () => {
      setCursorState("default");
    };

    document.addEventListener("mouseover", handleHoverIn);
    document.addEventListener("mouseout", handleHoverOut);

    // Animation loop
    let raf: number;
    const animate = () => {
      const { x, y } = mouse.current;

      dotPos.current.x = lerp(dotPos.current.x, x, 0.15);
      dotPos.current.y = lerp(dotPos.current.y, y, 0.15);

      ringPos.current.x = lerp(ringPos.current.x, x, 0.08);
      ringPos.current.y = lerp(ringPos.current.y, y, 0.08);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x}px, ${dotPos.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }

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

  // Hide on touch devices
  if (typeof window !== "undefined" && isTouchDevice()) return null;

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
        <div
          ref={labelRef}
          className="fixed top-0 left-0 z-[999999] pointer-events-none"
        >
          <span className="text-label text-[var(--accent-amber)] text-[10px]">
            VIEW
          </span>
        </div>
      )}
    </>
  );
}
