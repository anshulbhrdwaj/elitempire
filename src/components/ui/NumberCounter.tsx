"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { easings } from "@/lib/utils";

interface NumberCounterProps {
  from?: number;
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  formatFn?: (n: number) => string;
}

export default function NumberCounter({
  from = 0,
  to,
  suffix = "",
  prefix = "",
  duration = 2000,
  className = "",
  formatFn,
}: NumberCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  // Initialize with target `to` so SSR renders full numbers for search engine indexers
  const [displayValue, setDisplayValue] = useState(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    setDisplayValue(from);
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easings.easeOutExpo(progress);
      const currentValue = from + (to - from) * easedProgress;

      setDisplayValue(Math.round(currentValue * 10) / 10);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(to);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, from, to, duration]);

  const formatted = formatFn
    ? formatFn(displayValue)
    : displayValue >= 1000
    ? Math.round(displayValue).toLocaleString("en-IN")
    : Number.isInteger(to)
    ? Math.round(displayValue).toString()
    : displayValue.toFixed(1);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
