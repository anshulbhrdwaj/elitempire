"use client";

import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="relative min-h-[55dvh] flex items-end overflow-hidden pt-32 pb-16 px-4 sm:px-6 md:px-10 border-b border-[var(--border)]">
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-display-xl mb-6"
            >
              What we{" "}
              <span className="text-accent">build.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-body-lg max-w-[44ch]"
            >
              Six core services. Every one of them built to ship, scale, and earn its keep.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex items-end justify-end gap-4"
          >
            <a href="/contact" className="btn-filled">Start a Project</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
