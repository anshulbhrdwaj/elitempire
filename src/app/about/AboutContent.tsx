"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TextReveal from "@/components/ui/TextReveal";
import DualPersona from "@/components/about/DualPersona";
import ProcessTimeline from "@/components/about/ProcessTimeline";

const values = [
  {
    icon: "⬡",
    title: "Craft Over Shortcuts",
    description:
      "Every line of code, every campaign — built to last. We don't do quick fixes. We build foundations.",
  },
  {
    icon: "⬡",
    title: "Systems Over Campaigns",
    description:
      "Campaigns end. Systems compound. We build the machine, not just the output.",
  },
  {
    icon: "⬡",
    title: "Clarity Over Complexity",
    description:
      "Simple is harder than complex. We distill problems to their essence before solving them.",
  },
];

export default function AboutContent() {
  const missionRef = useRef<HTMLDivElement>(null);
  const missionInView = useInView(missionRef, { once: true, margin: "-10%" });
  const valuesRef = useRef<HTMLDivElement>(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-10%" });

  return (
    <>
      {/* Mission */}
      <section
        ref={missionRef}
        className="pt-40 md:pt-52 pb-20 md:pb-32 px-6 md:px-10"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-display-md leading-[1.15]">
            <TextReveal stagger delay={300}>
              Elitempire is what happens when a
            </TextReveal>
            <br />
            <span className="text-accent">
              <TextReveal delay={700}>
                developer and a marketer
              </TextReveal>
            </span>
            <br />
            <TextReveal stagger delay={900}>
              actually like each other.
            </TextReveal>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={missionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-body-lg max-w-xl mx-auto mt-8"
          >
            Most agencies split thinking from making. We never separated them.
            Same room. Same goals. Different superpowers.
          </motion.p>
        </div>
      </section>

      {/* Dual Persona */}
      <DualPersona />

      {/* Process */}
      <ProcessTimeline />

      {/* Values */}
      <section ref={valuesRef} className="py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <span className="text-label text-[var(--accent-amber)] mb-4 block">
              — WHAT WE BELIEVE
            </span>
            <h2 className="text-display-md">
              Principles,{" "}
              <span className="text-accent">not rules.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.15,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="group p-8 border border-[var(--border)] rounded-sm hover:border-[var(--accent-amber)] transition-all duration-500 hover-lift bg-[var(--surface)]"
              >
                <span className="text-[32px] mb-5 block text-[var(--accent-amber)] opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                  {value.icon}
                </span>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-[20px] text-[var(--text-primary)] mb-3">
                  {value.title}
                </h3>
                <p className="text-body">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
