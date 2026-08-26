"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const team = [
  {
    name: "Anshul Bhardwaj",
    role: "Full-Stack Developer",
    color: "var(--accent-amber)",
    story: [
      "Started building things at 15 — first with broken HTML, then with increasingly less broken JavaScript. Went through the PHP phase, the Ruby phase, survived the jQuery era, and came out the other side as an architect.",
      "Today, Anshul specializes in systems that need to work under pressure — real-time applications, complex data pipelines, and platforms where downtime means lost revenue. He thinks in APIs, dreams in database schemas, and believes the best code is the code that makes the next developer's life easier.",
      "His philosophy is simple: every technical decision is a business decision. An extra 200ms of load time isn't a dev problem — it's a revenue problem. A poorly structured database isn't a schema issue — it's a scaling ceiling.",
    ],
    tools: [
      "TypeScript / JavaScript",
      "React / Next.js",
      "Node.js / Python",
      "PostgreSQL / Redis",
      "AWS / Vercel",
      "Docker / CI/CD",
    ],
    approach:
      "Architecture-first. Every project starts with a system design document before a single line of code is written. The goal isn't just to build it — it's to build it so well that maintaining it feels boring.",
  },
  {
    name: "Ria Sekhri",
    role: "UI/UX & Product Designer",
    color: "var(--accent-light)",
    story: [
      "Ria approaches design like engineering — focused on clarity, user flow, and interaction mechanics. Every pixel served has a function, every animation serves feedback.",
      "She has designed intuitive interfaces for complex SaaS platforms, consumer web apps, and enterprise software systems. Her design systems ensure applications scale without visual or architectural bloat.",
      "Where many designers chase superficial aesthetic trends, Ria designs for task efficiency and user delight. She builds component libraries and design tokens that developers love integrating into codebase architectures.",
    ],
    tools: [
      "Figma / FigJam",
      "Design Systems & Tokens",
      "Prototyping & Wireframing",
      "User Research & Flows",
      "Tailwind CSS & UI Libraries",
      "Mobile UX & App Design",
    ],
    approach:
      "User-first, system-guided. Every interface begins with user journey mapping before pixels are laid down. Design isn't decor — it's the interface of function.",
  },
];

export default function DualPersona() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="section-pad border-t border-[var(--border)]">
      <div className="container">
        {team.map((person, personIndex) => (
          <div
            key={person.name}
            className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 ${
              personIndex > 0 ? "mt-24 md:mt-32 pt-24 md:pt-32 border-t border-[var(--border)]" : ""
            }`}
          >
            {/* Left — Identity */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              className="md:col-span-4 md:sticky md:top-32 md:self-start"
            >
              {/* Name & Role */}
              <h3 className="text-display-sm mb-2">{person.name}</h3>
              <span
                className="text-label text-[12px] block mb-6"
                style={{ color: person.color }}
              >
                {person.role}
              </span>

              {/* Approach */}
              <div className="glass rounded-lg p-5 mb-6">
                <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2">
                  APPROACH
                </span>
                <p className="text-body text-[13px]">{person.approach}</p>
              </div>

              {/* Tools */}
              <div>
                <span className="text-label text-[var(--text-dim)] text-[10px] block mb-3">
                  TOOLKIT
                </span>
                <div className="flex flex-wrap gap-2">
                  {person.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] border border-[var(--border)] rounded-full px-3 py-1.5 hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] transition-colors duration-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Story */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              className="md:col-span-8"
            >
              <div className="space-y-6">
                {person.story.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-[17px] leading-[1.7] font-[family-name:var(--font-body)] text-[var(--text-muted)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
