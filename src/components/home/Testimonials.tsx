"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "Psychiartist replaced five different tools we were duct-taping together. Scheduling, notes, billing — it's all in one place now. We save over 10 hours a week on admin alone.",
    author: "Dr. Meera Sharma",
    role: "Clinical Psychologist",
    project: "Psychiartist",
  },
  {
    quote: "Elitempire understood the emotional tone of my book before I could even explain it. The website they built made readers feel the story before they bought it.",
    author: "Aashray",
    role: "Author, Kaash",
    project: "Kaash Book",
  },
  {
    quote: "Our conversion rate went from 2% to almost 8% on mobile after the redesign. The attention to craft is unlike any agency we've worked with.",
    author: "Arjun Mehta",
    role: "CEO, Renterra",
    project: "Renterra",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [active, setActive] = useState(0);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[900px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-label text-[var(--accent-amber)] mb-4 block">
            — CLIENT STORIES
          </span>
          <h2 className="text-display-md">
            Don&apos;t take our word{" "}
            <span className="text-accent">for it.</span>
          </h2>
        </motion.div>

        {/* Testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="text-center"
            >
              {/* Quote mark */}
              <div className="text-[60px] md:text-[80px] text-[var(--accent-amber)] opacity-20 leading-none font-serif mb-4">
                &ldquo;
              </div>

              {/* Quote text */}
              <blockquote className="font-[family-name:var(--font-display)] text-[20px] md:text-[26px] leading-[1.4] text-[var(--text-primary)] mb-8 max-w-2xl mx-auto -mt-8">
                {testimonials[active].quote}
              </blockquote>

              {/* Attribution */}
              <div>
                <p className="font-[family-name:var(--font-display)] font-semibold text-[15px] text-[var(--text-primary)]">
                  {testimonials[active].author}
                </p>
                <p className="text-[12px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] uppercase tracking-[0.1em] mt-1">
                  {testimonials[active].role}
                </p>
                <p className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--accent-amber)] uppercase tracking-[0.12em] mt-1.5">
                  Project: {testimonials[active].project}
                </p>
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
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
