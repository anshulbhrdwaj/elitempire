"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="text-label text-[var(--accent-amber)] mb-6 block">
            404 — PAGE NOT FOUND
          </span>

          <h1 className="text-display-xl mb-6">
            Lost in the{" "}
            <span className="text-accent">void.</span>
          </h1>

          <p className="text-body-lg max-w-md mx-auto mb-10">
            The page you&apos;re looking for doesn&apos;t exist. It might have been moved,
            deleted, or perhaps it was never here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton variant="filled" href="/">
              Go Home
            </MagneticButton>
            <MagneticButton variant="outlined" href="/contact">
              Contact Us
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
