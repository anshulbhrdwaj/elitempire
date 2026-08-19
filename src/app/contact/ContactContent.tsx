"use client";

import { motion } from "framer-motion";
import TextReveal from "@/components/ui/TextReveal";
import ContactForm from "@/components/contact/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactContent() {
  const { t } = useLanguage();

  return (
    <section className="pt-32 md:pt-44 pb-20 md:pb-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Hero text */}
        <div className="mb-16 md:mb-24">
          <h1 className="text-display-lg">
            <TextReveal stagger delay={200}>
              {t("contact.title", "Let's build something")}
            </TextReveal>
            <br />
            <span className="text-accent">
              <TextReveal delay={600}>
                {t("contact.titleAccent", "unforgettable.")}
              </TextReveal>
            </span>
          </h1>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-4"
          >
            <div className="md:sticky md:top-32">
              <div className="space-y-8">
                {/* Email */}
                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2">
                    {t("contact.emailInfo", "EMAIL")}
                  </span>
                  <a
                    href="mailto:elitempire.in@gmail.com"
                    className="text-[18px] font-[family-name:var(--font-display)] text-[var(--text-primary)] underline-slide hover:text-[var(--accent-amber)] transition-colors duration-300"
                  >
                    elitempire.in@gmail.com
                  </a>
                </div>

                {/* Phone */}
                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2">
                    {t("contact.whatsappInfo", "WHATSAPP")}
                  </span>
                  <a
                    href="https://wa.me/919257507337?text=Hello%20Elitempire%20Team!%20I'd%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[18px] font-[family-name:var(--font-display)] text-[var(--text-primary)] underline-slide hover:text-[var(--accent-amber)] transition-colors duration-300"
                  >
                    +91 9257507337
                  </a>
                </div>

                {/* Location */}
                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2">
                    {t("contact.studioInfo", "STUDIO")}
                  </span>
                  <p className="text-[16px] text-[var(--text-muted)] font-[family-name:var(--font-body)]">
                    New Delhi & Bengaluru, India
                  </p>
                </div>

                {/* Socials */}
                <div>
                  <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2">
                    {t("contact.socialInfo", "SOCIAL")}
                  </span>
                  <div className="flex flex-col gap-2">
                    <a
                      href="https://www.instagram.com/elitempire.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-body hover:text-[var(--accent-amber)] transition-colors duration-300"
                    >
                      Instagram
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-40">
                        <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <a
                      href="https://x.com/Elitempire_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-body hover:text-[var(--accent-amber)] transition-colors duration-300"
                    >
                      X (Twitter)
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-40">
                        <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <a
                      href="https://www.reddit.com/user/elitempire/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-body hover:text-[var(--accent-amber)] transition-colors duration-300"
                    >
                      Reddit
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-40">
                        <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/company/elitempire-in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-body hover:text-[var(--accent-amber)] transition-colors duration-300"
                    >
                      LinkedIn
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-40">
                        <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <a
                      href="https://github.com/anshulbhrdwaj/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-body hover:text-[var(--accent-amber)] transition-colors duration-300"
                    >
                      GitHub
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="opacity-40">
                        <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Response time */}
                <div className="pt-4 border-t border-[var(--border)]">
                  <p className="text-label text-[var(--text-dim)] text-[10px]">
                    {t("contact.responseTime", "RESPONSE WITHIN 24 HOURS")}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="md:col-span-8"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
