"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { works } from "@/lib/works";

const testimonials = [
  {
    quote:
      "Psychiartist replaced five different tools we were duct-taping together. Scheduling, notes, billing — it's all in one place now. We save over 10 hours a week on admin alone.",
    author: "Dr. Meera Sharma",
    role: "Clinical Psychologist",
    project: "Psychiartist",
    slug: "psychiartist",
    metric: "10 hrs/week",
    metricLabel: "Saved in admin",
  },
  {
    quote:
      "Elitempire understood the emotional tone of my book before I could even explain it. The website they built made readers feel the story before they bought it.",
    author: "Aashray",
    role: "Author, Kaash",
    project: "Kaash Book",
    slug: "kaash-book",
    metric: "3× uplift",
    metricLabel: "In book sales",
  },
  {
    quote:
      "Our conversion rate went from 2% to almost 8% on mobile after the redesign. The attention to craft is unlike any agency we've worked with.",
    author: "Arjun Mehta",
    role: "CEO, Renterra",
    project: "Renterra",
    slug: "renterra",
    metric: "4× CVR",
    metricLabel: "Mobile conversion",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  const current = testimonials[active];
  const coverImage = works.find((w) => w.slug === current.slug)?.coverImage;

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-36 px-6 md:px-10 border-t border-[var(--border)] overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Background cover image — fades per testimonial */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {coverImage && (
            <img
              src={coverImage}
              alt=""
              className="w-full h-full object-cover opacity-[0.06] blur-xl scale-110"
            />
          )}
          <div className="absolute inset-0 bg-[var(--bg)]/70" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-[900px] mx-auto">
        {/* Label */}
        <div className="text-center mb-14">
          <span className="text-label text-[var(--accent-amber)] mb-4 block">
            — CLIENT RESULTS
          </span>
          <h2 className="text-display-md">
            Don't take our word{" "}
            <span className="text-accent">for it.</span>
          </h2>
        </div>

        {/* Testimonial */}
        <div className="text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            >
              {/* Metric callout */}
              <div className="inline-flex items-center gap-3 mb-8 px-5 py-2.5 rounded-full border border-[var(--accent-amber)]/30 bg-[var(--accent-amber)]/8">
                <span
                  className="font-[family-name:var(--font-display)] font-bold text-[var(--accent-amber)]"
                  style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}
                >
                  {current.metric}
                </span>
                <span className="text-label text-[var(--text-muted)]">
                  {current.metricLabel}
                </span>
              </div>

              {/* Quote */}
              <div
                className="font-[family-name:var(--font-accent-display)] text-[var(--accent-amber)] opacity-20 leading-none mb-3 select-none"
                style={{ fontSize: "80px" }}
                aria-hidden="true"
              >
                &ldquo;
              </div>
              <blockquote
                className="font-[family-name:var(--font-display)] text-[var(--text-primary)] max-w-2xl mx-auto -mt-8 mb-8"
                style={{ fontSize: "clamp(18px, 2.5vw, 26px)", lineHeight: 1.45 }}
              >
                {current.quote}
              </blockquote>

              {/* Attribution */}
              <div className="flex flex-col items-center gap-1">
                <p className="font-[family-name:var(--font-display)] font-semibold text-[16px] text-[var(--text-primary)]">
                  {current.author}
                </p>
                <p className="text-label text-[var(--text-muted)]">{current.role}</p>
                <a
                  href={`/work/${current.slug}`}
                  className="text-label text-[var(--accent-amber)] mt-1 hover:opacity-70 transition-opacity flex items-center gap-1"
                >
                  View {current.project} Case Study
                  <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                    <path d="M1 6H11M11 6L7 2M11 6L7 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex items-center justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? "w-8 h-2 bg-[var(--accent-amber)]"
                    : "w-2 h-2 bg-[var(--border)] hover:bg-[var(--text-dim)]"
                }`}
                aria-label={`View testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
