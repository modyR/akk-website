"use client";

import { motion, useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";

import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

/**
 * Subtle fade-up when the block enters the viewport (once by default).
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-12% 0px -12% 0px" });

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, y }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: 0.65,
        delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
}
