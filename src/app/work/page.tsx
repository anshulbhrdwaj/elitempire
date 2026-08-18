"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { works, getWorksByService } from "@/lib/works";
import CaseStudyCard from "@/components/work/CaseStudyCard";
import TextReveal from "@/components/ui/TextReveal";

const filters = ["All", "Development", "Marketing", "Full-Service"];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true });

  const filteredWorks = getWorksByService(activeFilter);

  return (
    <section className="pt-32 md:pt-40 pb-20 md:pb-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-label text-[var(--accent-amber)] mb-4 block"
          >
            CASE STUDIES
          </motion.span>
          <div className="text-display-lg">
            <TextReveal stagger delay={200}>
              Work that
            </TextReveal>
            <br />
            <span className="text-accent">
              <TextReveal delay={500}>
                moves needles.
              </TextReveal>
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-5 py-2.5 rounded-full border transition-all duration-300 ${
                activeFilter === filter
                  ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--bg)]"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorks.map((project, i) => (
            <CaseStudyCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {/* Empty state */}
        {filteredWorks.length === 0 && (
          <div className="text-center py-20">
            <p className="text-body-lg">No projects found for this filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
