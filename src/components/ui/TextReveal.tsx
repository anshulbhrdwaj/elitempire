"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

interface TextRevealProps {
  children: string;
  delay?: number;
  as?: React.ElementType<{ className?: string; children?: React.ReactNode }>;
  className?: string;
  stagger?: boolean;
  staggerDelay?: number;
}

export default function TextReveal({
  children,
  delay = 0,
  as: Tag = "span",
  className = "",
  stagger = false,
  staggerDelay = 0.06,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  if (stagger) {
    const words = children.split(" ");
    return (
      <Tag className={className}>
        <span ref={ref} className="inline">
          {words.map((word, i) => (
            <span 
              key={i} 
              className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] pt-[0.2em] -mt-[0.2em] pr-[0.15em] mr-[0.15em]"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={isInView ? { y: 0 } : { y: "110%" }}
                transition={{
                  duration: 0.8,
                  delay: delay / 1000 + i * staggerDelay,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      <span ref={ref} className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] pt-[0.2em] -mt-[0.2em] pr-[0.1em]">
        <motion.span
          className="inline-block"
          initial={{ y: "110%" }}
          animate={isInView ? { y: 0 } : { y: "110%" }}
          transition={{
            duration: 0.8,
            delay: delay / 1000,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          {children}
        </motion.span>
      </span>
    </Tag>
  );
}
