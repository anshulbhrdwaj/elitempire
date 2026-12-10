"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { useLanguage } from "@/context/LanguageContext";

const defaultProjectTypes = [
  { key: "webApps", label: "Web Apps" },
  { key: "mobileApps", label: "Mobile Apps" },
  { key: "saasPlatform", label: "SaaS Platform" },
  { key: "enterpriseSoftware", label: "Enterprise Software" },
  { key: "other", label: "Other" },
];

interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  presets: string[];
}

const currencies: CurrencyOption[] = [
  { code: "USD", symbol: "$", label: "USD ($)", presets: ["< $5k", "$5k - $15k", "$15k - $50k", "$50k+"] },
  { code: "EUR", symbol: "€", label: "EUR (€)", presets: ["< €5k", "€5k - €15k", "€15k - €50k", "€50k+"] },
  { code: "GBP", symbol: "£", label: "GBP (£)", presets: ["< £5k", "£5k - £15k", "£15k - £50k", "£50k+"] },
  { code: "INR", symbol: "₹", label: "INR (₹)", presets: ["₹15k - ₹30k", "₹30k - ₹75k", "₹75k - ₹2L", "₹2L - ₹10L", "₹10L+"] },
  { code: "AED", symbol: "AED", label: "AED", presets: ["< 15k AED", "15k - 50k AED", "50k - 150k AED", "150k+ AED"] },
  { code: "CAD", symbol: "CAD$", label: "CAD ($)", presets: ["< $5k CAD", "$5k - $15k CAD", "$15k - $50k CAD", "$50k+ CAD"] },
  { code: "AUD", symbol: "AUD$", label: "AUD ($)", presets: ["< $5k AUD", "$5k - $15k AUD", "$15k - $50k AUD", "$50k+ AUD"] },
];

export default function ContactForm() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [selectedProjectTypes, setSelectedProjectTypes] = useState<string[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyOption>(currencies[0]); // Default USD
  const [selectedPreset, setSelectedPreset] = useState<string>("");
  const [customBudget, setCustomBudget] = useState<string>("");
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const toggleProjectType = (typeLabel: string) => {
    setSelectedProjectTypes((prev) =>
      prev.includes(typeLabel)
        ? prev.filter((item) => item !== typeLabel)
        : [...prev, typeLabel]
    );
  };

  const handleCurrencyChange = (curr: CurrencyOption) => {
    setSelectedCurrency(curr);
    setSelectedPreset("");
    setCustomBudget("");
  };

  const getFinalBudget = (): string => {
    if (isCustomMode) {
      return customBudget ? `${selectedCurrency.code} ${selectedCurrency.symbol}${customBudget}` : "";
    }
    return selectedPreset;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    setErrorMessage("");

    try {
      const finalBudget = getFinalBudget();
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        projectType: selectedProjectTypes.join(", "),
        budget: finalBudget,
        currency: selectedCurrency.code,
        message: formData.message,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setErrorMessage(data.error || "Failed to send message. Please try again.");
        setFormState("error");
      } else {
        setFormState("success");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage("Network error. Please check your connection and try again.");
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="flex flex-col items-center justify-center text-center py-16 px-6 bg-[var(--surface-elevated)] rounded-2xl border border-[var(--border)]"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-16 h-16 rounded-full border-2 border-[var(--accent-amber)] flex items-center justify-center mb-6"
        >
          <motion.svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <motion.path
              d="M5 13L9 17L19 7"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        <h3 className="text-display-sm mb-3">
          {t("contact.successTitle", "We'll be in touch.")}
        </h3>
        <p className="text-body text-[14px] text-[var(--text-muted)] max-w-md mb-6">
          {t("contact.successDesc", "Your project details have reached our founders directly. We'll review your scope and get back to you within 24 hours.")}
        </p>

        <a
          href="https://wa.me/919257507337?text=Hello%20Elitempire%20Team!%20I%20just%20submitted%20a%20project%20inquiry%20on%20your%20website."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[12px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-5 py-2.5 rounded-full bg-[var(--accent-amber)]/10 border border-[var(--accent-amber)]/30 text-[var(--accent-amber)] hover:bg-[var(--accent-amber)]/20 transition-all duration-300"
        >
          Follow up instantly on WhatsApp →
        </a>
      </motion.div>
    );
  }

  return (
    <form
      id="inquiry-form"
      name="project-inquiry"
      aria-label="Project Inquiry Contact Form"
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      {/* Name */}
      <div className="relative">
        <label
          htmlFor="client-name"
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "name" || formData.name
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          {t("contact.name", "Your Name / Company")}
        </label>
        <input
          id="client-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          aria-required="true"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          onFocus={() => setFocusedField("name")}
          onBlur={() => setFocusedField(null)}
          className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent-amber)] text-[var(--text-primary)] text-[15px] py-3 outline-none transition-colors duration-300"
        />
      </div>

      {/* Email */}
      <div className="relative">
        <label
          htmlFor="client-email"
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "email" || formData.email
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          {t("contact.email", "Work Email Address")}
        </label>
        <input
          id="client-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-required="true"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField(null)}
          className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent-amber)] text-[var(--text-primary)] text-[15px] py-3 outline-none transition-colors duration-300"
        />
      </div>

      {/* Phone */}
      <div className="relative">
        <label
          htmlFor="client-phone"
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "phone" || formData.phone
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          {t("contact.phone", "Phone / WhatsApp Number (with country code)")}
        </label>
        <input
          id="client-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          aria-required="true"
          pattern="^\+?[0-9\s\-()]{7,20}$"
          title="Enter a valid phone number, e.g. +91 98765 43210"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          onFocus={() => setFocusedField("phone")}
          onBlur={() => setFocusedField(null)}
          className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent-amber)] text-[var(--text-primary)] text-[15px] py-3 outline-none transition-colors duration-300"
        />
      </div>

      {/* Project Type Multi-Select */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-label text-[var(--text-dim)] text-[10px] block">
            {t("contact.projectTypeLabel", "PROJECT SCOPE (SELECT ALL THAT APPLY)")}
          </span>
          {selectedProjectTypes.length > 0 && (
            <span className="text-[10px] font-[family-name:var(--font-mono)] text-[var(--accent-amber)] font-semibold">
              {selectedProjectTypes.length} {t("contact.multiSelectHint", "selected")}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {defaultProjectTypes.map((pt) => {
            const translatedLabel = t(`projects.${pt.key}`, pt.label);
            const isSelected = selectedProjectTypes.includes(translatedLabel);

            return (
              <button
                key={pt.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleProjectType(translatedLabel)}
                className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-all duration-300 flex items-center gap-1.5 ${
                  isSelected
                    ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--bg)] font-semibold shadow-md"
                    : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--surface)]"
                }`}
              >
                {isSelected && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {translatedLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Currency & Budget Section */}
      <div>
        {/* Currency Selector */}
        <div className="mb-4">
          <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2">
            TARGET CURRENCY
          </span>
          <div className="flex flex-wrap gap-2">
            {currencies.map((curr) => (
              <button
                key={curr.code}
                type="button"
                aria-pressed={selectedCurrency.code === curr.code}
                onClick={() => handleCurrencyChange(curr)}
                className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-lg border transition-all duration-300 ${
                  selectedCurrency.code === curr.code
                    ? "border-[var(--accent-amber)] bg-[var(--accent-amber)]/15 text-[var(--accent-amber)] font-bold"
                    : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)] bg-[var(--surface)]"
                }`}
              >
                {curr.label}
              </button>
            ))}
          </div>
        </div>

        {/* Budget Range Presets */}
        <div>
          <span className="text-label text-[var(--text-dim)] text-[10px] block mb-2.5">
            {t("contact.budgetLabel", "ESTIMATED BUDGET")} ({selectedCurrency.code})
          </span>

          <div className="flex flex-wrap gap-2">
            {selectedCurrency.presets.map((preset) => {
              const isSelected = !isCustomMode && selectedPreset === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedPreset(preset);
                    setIsCustomMode(false);
                  }}
                  className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-all duration-300 ${
                    isSelected
                      ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--bg)] font-semibold shadow-md"
                      : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--surface)]"
                  }`}
                >
                  {preset}
                </button>
              );
            })}

            {/* Custom Budget Toggle Button */}
            <button
              type="button"
              aria-pressed={isCustomMode}
              onClick={() => {
                setIsCustomMode(true);
                setSelectedPreset("");
              }}
              className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-all duration-300 ${
                isCustomMode
                  ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--bg)] font-semibold shadow-md"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--surface)]"
              }`}
            >
              + Custom Amount
            </button>
          </div>

          {/* Custom Budget Amount Input */}
          {isCustomMode && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 relative"
            >
              <div className="flex items-center gap-3 bg-[var(--surface-elevated)] border border-[var(--border)] rounded-xl px-4 py-2.5">
                <span className="text-xs font-[family-name:var(--font-mono)] text-[var(--accent-amber)] font-bold">
                  {selectedCurrency.code} ({selectedCurrency.symbol})
                </span>
                <input
                  type="text"
                  placeholder={`Enter budget (e.g. 10,000 - 25,000)`}
                  value={customBudget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  className="w-full bg-transparent text-[14px] text-[var(--text-primary)] outline-none placeholder-[var(--text-dim)]"
                  autoFocus
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="relative">
        <label
          htmlFor="client-message"
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "message" || formData.message
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          {t("contact.messageLabel", "Tell us about your product goals, timeline, or scope")}
        </label>
        <textarea
          id="client-message"
          name="message"
          required
          aria-required="true"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          onFocus={() => setFocusedField("message")}
          onBlur={() => setFocusedField(null)}
          rows={4}
          className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent-amber)] text-[var(--text-primary)] text-[15px] py-3 outline-none transition-colors duration-300 resize-none"
        />
      </div>

      {/* Error Feedback */}
      {formState === "error" && errorMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
        >
          {errorMessage}
        </motion.div>
      )}

      {/* Submit & Micro Trust */}
      <div className="pt-2 space-y-4">
        <MagneticButton
          variant="filled"
          onClick={() => {}}
          size="lg"
        >
          {formState === "sending" ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" className="opacity-25" />
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-75" />
              </svg>
              {t("contact.sending", "Sending Inquiry...")}
            </span>
          ) : (
            <span className="flex items-center gap-2">
              {t("contact.sendButton", "Send Project Inquiry")}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </MagneticButton>

        <p className="text-[11px] font-[family-name:var(--font-mono)] text-[var(--text-dim)] uppercase tracking-[0.08em]">
          🔒 100% Confidential · Free Discovery Estimate · Direct Founder Communication
        </p>
      </div>
    </form>
  );
}
