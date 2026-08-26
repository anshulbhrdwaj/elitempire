"use client";

import { motion } from "framer-motion";

export default function ServicesCTA() {
  return (
    <section className="section-pad px-4 sm:px-6 md:px-10 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-display-md mb-6">
              Not sure which service fits?{" "}
              <span className="text-accent">Let's talk.</span>
            </h2>
            <p className="text-body max-w-[42ch]">
              Fill in the contact form and we'll scope the right solution within 48 hours.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-start lg:justify-end"
          >
            <a href="/contact" className="btn-filled">Start a Project</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
