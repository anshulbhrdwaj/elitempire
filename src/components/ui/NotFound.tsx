"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="min-h-[85dvh] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-40" />
      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl mx-auto"
        >
          <span className="text-label text-[var(--accent)] tracking-[0.2em] mb-6 block">
            ERROR 404
          </span>

          <h1 className="text-display-xl mb-6">
            Lost in the{" "}
            <span className="text-accent">void.</span>
          </h1>

          <p className="text-body-lg max-w-md mx-auto mb-10">
            The page you are looking for does not exist. It might have been moved,
            renamed, or was never here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton variant="filled" href="/">
              Return Home
            </MagneticButton>
            <MagneticButton variant="outlined" href="/contact">
              Start a Project
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
