"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const team = [
  {
    name: "Umang Bhardwaj",
    role: "Full-Stack Developer",
    color: "var(--accent-amber)",
    story: [
      "Started building things at 15 — first with broken HTML, then with increasingly less broken JavaScript. Went through the PHP phase, the Ruby phase, survived the jQuery era, and came out the other side as an architect.",
      "Today, Umang specializes in systems that need to work under pressure — real-time applications, complex data pipelines, and platforms where downtime means lost revenue. He thinks in APIs, dreams in database schemas, and believes the best code is the code that makes the next developer's life easier.",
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
    role: "Growth Marketer",
    color: "var(--accent-blue)",
    story: [
      "Ria didn't start in marketing — she started in numbers. A background in analytics gave her the superpower that most marketers lack: the ability to know, not guess, what's working.",
      "She's built growth engines for D2C brands, SaaS platforms, and service businesses across India. From zero-to-one organic strategies to scaling paid media profitably, her playbook isn't borrowed from Twitter threads — it's tested with real rupees.",
      "Where most marketers chase vanity metrics, Ria optimizes for the metric that matters: revenue per effort-hour. She builds systems — automated funnels, attribution models, content engines — that compound while she sleeps.",
    ],
    tools: [
      "Google Ads / Meta Ads",
      "GA4 / GTM",
      "Ahrefs / Semrush",
      "HubSpot / Mailchimp",
      "Figma / Canva",
      "Python / SQL for analytics",
    ],
    approach:
      "Data-driven, but not data-paralyzed. Every campaign has a hypothesis. Every hypothesis gets tested. Every test gets documented. It's not creativity OR analytics — it's creativity THROUGH analytics.",
  },
];

export default function DualPersona() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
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
