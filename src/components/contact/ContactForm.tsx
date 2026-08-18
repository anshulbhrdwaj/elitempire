"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const projectTypes = [
  "Web Apps",
  "Mobile Apps",
  "SaaS Platform",
  "Enterprise Software",
  "Other",
];

const budgetRanges = ["<5L", "5-15L", "15-50L", "50L+"];

export default function ContactForm() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setFormState("success");
  };

  if (formState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="flex flex-col items-center justify-center text-center py-20"
      >
        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-16 h-16 rounded-full border-2 border-emerald-400 flex items-center justify-center mb-8"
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
              stroke="#4ADE80"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            />
          </motion.svg>
        </motion.div>

        <h3 className="text-display-sm mb-3">We&apos;ll be in touch.</h3>
        <p className="text-label text-[var(--text-muted)]">
          Usually within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Name */}
      <div className="relative">
        <label
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "name" || formData.name
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          Name
        </label>
        <input
          type="text"
          required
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
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "email" || formData.email
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          Email
        </label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField(null)}
          className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent-amber)] text-[var(--text-primary)] text-[15px] py-3 outline-none transition-colors duration-300"
        />
      </div>

      {/* Project Type */}
      <div>
        <span className="text-label text-[var(--text-dim)] text-[10px] block mb-3">
          PROJECT TYPE
        </span>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFormData({ ...formData, projectType: type })}
              className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-all duration-300 ${
                formData.projectType === type
                  ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--bg)]"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div>
        <span className="text-label text-[var(--text-dim)] text-[10px] block mb-3">
          BUDGET RANGE
        </span>
        <div className="flex flex-wrap gap-2">
          {budgetRanges.map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setFormData({ ...formData, budget: range })}
              className={`text-[11px] font-[family-name:var(--font-mono)] uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-all duration-300 ${
                formData.budget === range
                  ? "border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--bg)]"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              ₹{range}
            </button>
          ))}
        </div>
      </div>

      {/* Message */}
      <div className="relative">
        <label
          className={`absolute left-0 transition-all duration-300 text-[var(--text-muted)] pointer-events-none ${
            focusedField === "message" || formData.message
              ? "text-[10px] font-[family-name:var(--font-mono)] uppercase tracking-[0.15em] -top-2 text-[var(--accent-amber)]"
              : "text-[15px] top-3"
          }`}
        >
          Tell us about your project
        </label>
        <textarea
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          onFocus={() => setFocusedField("message")}
          onBlur={() => setFocusedField(null)}
          rows={4}
          className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent-amber)] text-[var(--text-primary)] text-[15px] py-3 outline-none transition-colors duration-300 resize-none"
        />
      </div>

      {/* Submit */}
      <div className="pt-4">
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
              Sending...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Send Message
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </MagneticButton>
      </div>
    </form>
  );
}
