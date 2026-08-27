"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { SoundToggleNavbar } from "@/components/ui/AudioPlayer";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pathname, setPathname] = useState("/");
  const { t } = useLanguage();

  const navLinks = [
    { label: t("nav.services", "Services"), href: "/services" },
    { label: t("nav.work", "Work"), href: "/work" },
    { label: t("nav.pricing", "Pricing"), href: "/pricing" },
    { label: t("nav.about", "About"), href: "/about" },
    { label: t("nav.blog", "Blog"), href: "/blog" },
  ];

  useEffect(() => {
    setPathname(window.location.pathname);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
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
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled
            ? "bg-[var(--bg)]/92 backdrop-blur-xl border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
        style={{ height: scrolled ? "64px" : "72px" }}
      >
        {/* Accent gradient line — top of nav */}
        <div
          className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{
            background: scrolled
              ? "linear-gradient(to right, transparent 5%, rgba(128,0,32,0.35) 50%, transparent 95%)"
              : "transparent",
            transition: "background 0.5s ease",
          }}
        />

        <nav className="container relative flex items-center justify-between h-full">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center group py-1 shrink-0"
          >
            <img
              src="/logo-red-transparent.png"
              alt="Elitempire"
              width={800}
              height={195}
              decoding="async"
              className="h-7 sm:h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
            />
          </a>

          {/* Desktop Nav — centered, single line */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-label text-[10px] underline-slide transition-colors duration-300 ${
                  pathname === link.href || pathname?.startsWith(link.href + "/")
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <SoundToggleNavbar />
            <LanguageSwitcher />

            {/* Availability indicator */}
            <div className="flex items-center gap-2 text-[9px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] tracking-[0.12em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
              {t("nav.available", "Available")}
            </div>

            <MagneticButton variant="outlined" href="/contact" size="sm">
              <span>{t("nav.talk", "Start a Project")}</span>
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="ml-1">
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

          {/* Mobile hamburger — Clean Brass Lines (No ring/border) */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col justify-center items-center gap-[5px] w-7 h-7 z-[70] relative bg-transparent border-0 p-0 cursor-pointer"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{
                rotate: mobileOpen ? 45 : 0,
                y: mobileOpen ? 6.5 : 0,
              }}
              className="block w-6 h-[1.75px] bg-[var(--accent)] origin-center rounded-full"
            />
            <motion.span
              animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
              className="block w-6 h-[1.75px] bg-[var(--accent)] origin-center rounded-full"
            />
            <motion.span
              animate={{
                rotate: mobileOpen ? -45 : 0,
                y: mobileOpen ? -6.5 : 0,
              }}
              className="block w-6 h-[1.75px] bg-[var(--accent)] origin-center rounded-full"
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[55] bg-[var(--bg)] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-7">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-display-sm hover:text-[var(--accent)] transition-colors duration-300 ${
                      pathname === link.href
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}

              {/* Contact CTA in mobile menu */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={`text-display-sm hover:text-[var(--accent)] transition-colors duration-300 ${
                    pathname === "/contact"
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-primary)]"
                  }`}
                >
                  Contact
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-4 mt-8"
              >
                <div className="flex items-center gap-3">
                  <SoundToggleNavbar />
                  <LanguageSwitcher />
                </div>
                <div className="flex items-center gap-2 text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
                  {t("nav.available", "Available for projects")}
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
