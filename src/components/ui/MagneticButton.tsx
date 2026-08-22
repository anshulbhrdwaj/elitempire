"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: "filled" | "outlined" | "primary" | "ghost";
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
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;

      setPosition({ x: distX * 0.3, y: distY * 0.3 });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const sizeClasses = {
    sm: "px-4 py-2 text-[11px]",
    md: "px-6 py-3 text-[12px]",
    lg: "px-8 py-4 text-[13px]",
  };

  const variantClasses = {
    filled:
      "bg-[var(--accent-amber)] text-[var(--bg)] border border-[var(--accent-amber)] hover:brightness-110",
    outlined:
      "bg-transparent text-[var(--accent-amber)] border border-[var(--accent-amber)] hover:bg-[var(--accent-amber)] hover:text-[var(--bg)]",
    primary:
      "bg-[var(--accent-amber)] text-[var(--bg)] border border-[var(--accent-amber)] hover:brightness-110",
    ghost:
      "bg-transparent text-[var(--text-muted)] border border-[var(--border)] hover:text-[var(--text-primary)] hover:border-[var(--text-muted)]",
  };

  const Tag = href ? "a" : "button";

  return (
    <motion.div
      style={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      <Tag
        ref={buttonRef as React.Ref<HTMLAnchorElement & HTMLButtonElement>}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className={`
          inline-flex items-center gap-2 rounded-full
          font-[family-name:var(--font-mono)] uppercase tracking-[0.12em]
          transition-all duration-300 ease-[var(--transition)]
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${className}
        `}
      >
        <motion.span
          animate={{ scale: isHovered ? 1.02 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex items-center gap-2"
        >
          {children}
        </motion.span>
      </Tag>
    </motion.div>
  );
}
