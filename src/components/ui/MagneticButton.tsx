"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: "filled" | "outlined";
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function MagneticButton({
  children,
  variant = "outlined",
  href,
  onClick,
  className = "",
  size = "md",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;

    setPosition({ x: distX * 0.28, y: distY * 0.28 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  const sizeClasses = {
    sm: "px-4 py-2 text-[11px]",
    md: "px-6 py-2.5 text-[12px]",
    lg: "px-8 py-3.5 text-[13px]",
  };

  const variantClasses = {
    filled:
      "bg-[var(--accent)] text-[#060608] border border-[var(--accent)] font-semibold hover:bg-[var(--accent-light)] hover:border-[var(--accent-light)] hover:shadow-[0_4px_24px_rgba(200,169,126,0.35)]",
    outlined:
      "bg-transparent text-[var(--accent)] border border-[var(--accent)] font-medium hover:bg-[var(--accent)] hover:text-[#060608] hover:border-[var(--accent)] hover:shadow-[0_4px_24px_rgba(200,169,126,0.25)]",
  };

  const Tag = href ? "a" : "button";

  return (
    <motion.div
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.1 }}
      className="inline-block relative z-10"
    >
      <Tag
        ref={buttonRef as React.Ref<HTMLAnchorElement & HTMLButtonElement>}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`
          inline-flex items-center justify-center gap-2 rounded-full
          font-[family-name:var(--font-mono)] uppercase tracking-[0.12em]
          transition-colors duration-300 ease-out cursor-pointer select-none
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${className}
        `}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
