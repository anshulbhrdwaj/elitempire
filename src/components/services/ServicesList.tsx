"use client";

import { motion } from "framer-motion";
import { SERVICES_DATA } from "@/lib/services";

export default function ServicesList() {
  return (
    <section className="section-pad" aria-label="All services">
      <div className="container">
        <div className="flex flex-col gap-0">
          {SERVICES_DATA.map((service) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-[var(--border)] last:border-b py-16"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-10 lg:gap-16 items-start">
                {/* Number */}
                <span className="font-[family-name:var(--font-display)] font-800 text-[64px] leading-none tracking-[-0.04em] text-[var(--border)] select-none">
                  {service.number}
                </span>

                {/* Content */}
                <div className="flex flex-col gap-6">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-label text-[9px] px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--text-dim)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <a
                      href={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-3 text-display-sm hover:text-[var(--accent-light)] transition-colors"
                    >
                      <span>{service.title}</span>
                      <span className="text-[18px] opacity-0 group-hover:opacity-100 transition-opacity text-[var(--accent-light)]">
                        ↗
                      </span>
                    </a>
                    <p className="text-[13px] font-mono text-[var(--accent-light)] mt-1">
                      {service.heroBadge}
                    </p>
                  </div>

                  <p className="text-body max-w-[58ch]">{service.description}</p>

                  {/* Deliverables */}
                  <div className="flex flex-col gap-2 mt-2">
                    {service.deliverables.map((d) => (
                      <div key={d} className="flex items-center gap-3 text-body text-[13px] text-[var(--text-muted)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeframe & Links */}
                <div className="flex flex-col items-start lg:items-end gap-2 lg:pt-4">
                  <span className="text-label text-[var(--text-dim)] text-[9px] mb-1">Typical timeline</span>
                  <span className="font-[family-name:var(--font-body)] font-600 text-[var(--text-primary)] text-[15px]">
                    {service.timeframe}
                  </span>
                  
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 mt-4 w-full sm:w-auto">
                    <a
                      href={`/services/${service.slug}`}
                      className="btn-filled text-[11px] px-5 py-2.5 text-center justify-center"
                    >
                      Explore Service
                    </a>
                    <a
                      href="/contact"
                      className="btn-outlined text-[11px] px-5 py-2.5 text-center justify-center"
                    >
                      Start a Project
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
