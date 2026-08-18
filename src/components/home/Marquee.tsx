"use client";

import { useRef, useState } from "react";

const row1Items = [
  "NEXT.JS",
  "REACT",
  "TAILWIND",
  "NODE.JS",
  "POSTGRESQL",
  "FIGMA",
  "WEBFLOW",
  "PYTHON",
  "FRAMER",
  "TYPESCRIPT",
  "AWS",
  "DOCKER",
];

const row2Items = [
  "MOBILE APPS",
  "WEB APPLICATIONS",
  "SAAS PLATFORMS",
  "ENTERPRISE SOFTWARE",
  "FULL-STACK ARCHITECTURE",
  "REST & GRAPHQL APIS",
  "CLOUD INFRASTRUCTURE",
  "SYSTEMS DESIGN",
  "DATABASE OPTIMIZATION",
  "PWA DEVELOPMENT",
];

function MarqueeRow({
  items,
  direction = "left",
  speed = 35,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}) {
  const [isPaused, setIsPaused] = useState(false);

  // Double the items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div
      className="overflow-hidden py-3 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={`flex whitespace-nowrap ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{
          animationDuration: `${speed}s`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center mx-4 text-[11px] font-[family-name:var(--font-mono)] tracking-[0.15em] uppercase transition-colors duration-300 text-[var(--text-dim)] group-hover:text-[var(--text-primary)]"
          >
            {item}
            <span className="ml-8 text-[var(--accent-amber)] opacity-60">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="border-t border-b border-[var(--border-light)] bg-[var(--surface)] relative overflow-hidden">
      <MarqueeRow items={row1Items} direction="left" speed={40} />
      <div className="border-t border-[var(--border-light)]" />
      <MarqueeRow items={row2Items} direction="right" speed={45} />
    </section>
  );
}
