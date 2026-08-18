"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description:
      "We start by understanding everything — your business, your audience, your competitors, your constraints. We map the landscape before we build on it.",
  },
  {
    number: "02",
    title: "Strategy Architecture",
    description:
      "No wireframes yet. First comes the strategy document — what we're building, why, for whom, and how we'll measure success. Alignment before action.",
  },
  {
    number: "03",
    title: "Design & Prototype",
    description:
      "High-fidelity designs that aren't just pretty — they're tested. We prototype key interactions and validate with real users before writing production code.",
  },
  {
    number: "04",
    title: "Build & Integrate",
    description:
      "Clean architecture, tested code, CI/CD from day one. We build in public sprints with weekly demos — no surprises at launch.",
  },
  {
    number: "05",
    title: "Launch & Monitor",
    description:
      "Launch day is just another Tuesday. We've already run load tests, set up monitoring, and prepared rollback plans. The real work starts after launch.",
  },
  {
    number: "06",
    title: "Optimize & Scale",
    description:
      "Data flows in, insights emerge, optimizations ship. We don't hand off and disappear — we stay until the numbers tell us our work here is done.",
  },
];

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 px-6 md:px-10 bg-[var(--surface)] border-t border-[var(--border)]"
    >
      <div className="max-w-[900px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="text-label text-[var(--accent-amber)] mb-4 block">
            — OUR PROCESS
          </span>
          <h2 className="text-display-md">
            Six steps.{" "}
            <span className="text-accent">Zero shortcuts.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line (background) */}
          <div className="absolute left-[19px] md:left-[23px] top-0 bottom-0 w-[1px] bg-[var(--border)]" />

          {/* Timeline line (progress) */}
          <motion.div
            className="absolute left-[19px] md:left-[23px] top-0 w-[1px] bg-[var(--accent-amber)] origin-top"
            style={{ height: lineHeight }}
          />

          {/* Steps */}
          <div className="space-y-16 md:space-y-20">
            {steps.map((step, i) => (
              <TimelineStep key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineStep({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.1,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="flex gap-6 md:gap-10 relative"
    >
      {/* Dot */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-[10px] h-[10px] md:w-[12px] md:h-[12px] rounded-full mt-1.5"
          style={{
            backgroundColor: isInView ? "var(--accent-amber)" : "var(--border)",
            boxShadow: isInView
              ? "0 0 12px rgba(245, 166, 35, 0.3)"
              : "none",
          }}
        />
      </div>

      {/* Content */}
      <div className="pb-2">
        <span className="text-label text-[var(--accent-amber)] text-[11px] mb-2 block">
          {step.number}
        </span>
        <h3 className="font-[family-name:var(--font-display)] font-bold text-[22px] md:text-[26px] text-[var(--text-primary)] mb-3">
          {step.title}
        </h3>
        <p className="text-body max-w-lg">{step.description}</p>
      </div>
    </motion.div>
  );
}
