"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0A0B]/90 backdrop-blur-md border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-[1400px] flex items-center justify-between px-6 md:px-10 h-[72px]">
          {/* Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <Image
              src="/images/logo.png"
              alt="Auralytics"
              width={32}
              height={32}
              className="w-7 h-7 md:w-8 md:h-8 transition-transform duration-300 group-hover:scale-110"
            />
            <span className="font-[family-name:var(--font-display)] text-[var(--text-primary)] font-bold text-[14px] md:text-[15px] tracking-[0.12em] uppercase group-hover:text-[var(--accent-amber)] transition-colors duration-300">
              AURALYTICS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-label underline-slide transition-colors duration-300 ${
                  pathname === link.href || pathname?.startsWith(link.href + "/")
                    ? "text-[var(--accent-amber)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-5">
            {/* Availability pill */}
            <div className="flex items-center gap-2 text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] tracking-[0.1em] uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              Available for projects
            </div>

            <MagneticButton variant="outlined" href="/contact" size="sm">
              <span>Let&apos;s Talk</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="ml-1">
                <path
                  d="M1 11L11 1M11 1H3M11 1V9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
          </div>

          {/* Mobile hamburger — z-index higher than overlay */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-[6px] w-7 z-[70] relative"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{
                rotate: mobileOpen ? 45 : 0,
                y: mobileOpen ? 7.5 : 0,
              }}
              className="block w-full h-[1.5px] bg-[var(--text-primary)] origin-center"
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
              className="block w-full h-[1.5px] bg-[var(--text-primary)] origin-center"
            />
            <motion.span
              animate={{
                rotate: mobileOpen ? -45 : 0,
                y: mobileOpen ? -7.5 : 0,
              }}
              className="block w-full h-[1.5px] bg-[var(--text-primary)] origin-center"
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile overlay — below the header z-index so hamburger stays clickable */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[55] bg-[var(--bg)] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-display-md hover:text-[var(--accent-amber)] transition-colors duration-300 ${
                      pathname === link.href
                        ? "text-[var(--accent-amber)]"
                        : "text-[var(--text-primary)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
              >
                <div className="flex items-center gap-2 text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] mt-8">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
                  Available for projects
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
