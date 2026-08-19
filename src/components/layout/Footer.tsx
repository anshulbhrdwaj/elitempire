"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const { t } = useLanguage();

  const footerLinks = {
    [t("footer.navigation", "Navigation")]: [
      { label: t("nav.work", "Work"), href: "/work" },
      { label: t("nav.about", "About"), href: "/about" },
      { label: t("nav.contact", "Contact"), href: "/contact" },
    ],
    [t("footer.connect", "Connect")]: [
      { label: "Instagram", href: "https://www.instagram.com/elitempire.in/", external: true },
      { label: "X (Twitter)", href: "https://x.com/Elitempire_", external: true },
      { label: "Reddit", href: "https://www.reddit.com/user/elitempire/", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/elitempire-in", external: true },
      { label: "GitHub", href: "https://github.com/anshulbhrdwaj/", external: true },
    ],
  };

  return (
    <footer
      ref={ref}
      className="border-t border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-5"
          >
            <Link href="/" className="inline-block mb-5 group">
              <Image
                src="/logo-transparent.png"
                alt="Logo"
                width={64}
                height={64}
                className="w-12 h-12 md:w-14 md:h-14 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-body max-w-xs mb-6">
              {t("footer.tagline", "Software & App Development studio by Umang Bhardwaj & Ria Sekhri. We build apps, webapps, software & SaaS.")}
            </p>
            <div className="flex items-center gap-2 text-[10px] font-[family-name:var(--font-mono)] text-[var(--text-muted)] tracking-[0.1em] uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              {t("footer.available", "Available for projects")}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="md:col-span-2"
            >
              <h4 className="text-label text-[var(--text-dim)] mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-body text-[13px] hover:text-[var(--accent-amber)] transition-colors duration-300 inline-flex items-center gap-1.5"
                      >
                        {link.label}
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none" className="opacity-40">
                          <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-body text-[13px] hover:text-[var(--accent-amber)] transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-3"
          >
            <h4 className="text-label text-[var(--text-dim)] mb-5">
              {t("footer.getInTouch", "Get in touch")}
            </h4>
            <a
              href="mailto:elitempire.in@gmail.com"
              className="text-body text-[14px] text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors duration-300 underline-slide block mb-2"
            >
              elitempire.in@gmail.com
            </a>
            <a
              href="https://wa.me/919257507337?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="text-body text-[14px] text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors duration-300 underline-slide block mb-4"
            >
              +91 9257507337 (WhatsApp)
            </a>
            <p className="text-body text-[13px] mb-6">
              Jaipur, India
              <br />
              Available globally
            </p>

            <LanguageSwitcher />
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border)] px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between py-5 gap-3">
          <p className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] tracking-[0.08em]">
            © {new Date().getFullYear()} Elitempire. {t("footer.rights", "All rights reserved.")}
          </p>
          <p className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] tracking-[0.08em]">
            {t("footer.builtBy", "Designed & built by Elitempire")}
          </p>
        </div>
      </div>
    </footer>
  );
}
