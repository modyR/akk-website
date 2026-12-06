"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { type ReactNode, useRef } from "react";

import { cn } from "@/lib/cn";

type HeroParallaxProps = {
  children: ReactNode;
  watermarkSrc: string;
  watermarkAlt?: string;
  className?: string;
};

/**
 * Subtle parallax on the watermark only (reduces perceived flatness without hurting CLS).
 */
export function HeroParallax({
  children,
  watermarkSrc,
  watermarkAlt = "",
  className,
}: HeroParallaxProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={ref}
      className={cn(
        "bg-dark relative overflow-hidden text-white",
        className
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{ y }}
        aria-hidden
      >
        <Image
          src={watermarkSrc}
          alt={watermarkAlt}
          fill
          unoptimized
          className="object-contain object-center scale-110"
          sizes="100vw"
        />
      </motion.div>
      <div className="relative z-10">{children}</div>
    </section>
  );
}
