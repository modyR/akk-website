"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect } from "react";

import { cn } from "@/lib/cn";

type ImageLightboxProps = {
  images: string[];
  alts: string[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  caption?: string;
};

function NavButton({
  direction,
  onClick,
  className,
}: {
  direction: "prev" | "next";
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none",
        className
      )}
      aria-label={direction === "prev" ? "Previous image" : "Next image"}
    >
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden
      >
        {direction === "prev" ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 19l-7-7 7-7"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5l7 7-7 7"
          />
        )}
      </svg>
    </button>
  );
}

export function ImageLightbox({
  images,
  alts,
  index,
  onClose,
  onIndexChange,
  caption,
}: ImageLightboxProps) {
  const total = images.length;
  const hasMultiple = total > 1;

  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + total) % total);
  }, [index, total, onIndexChange]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % total);
  }, [index, total, onIndexChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, goPrev, goNext]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const src = images[index];
  const alt = alts[index] ?? "Gallery image";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/90"
        onClick={onClose}
        aria-label="Close viewer"
      />

      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:top-6 sm:right-6"
        aria-label="Close"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {hasMultiple && (
        <NavButton
          direction="prev"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute top-1/2 left-2 z-30 -translate-y-1/2 sm:left-4 md:left-8"
        />
      )}

      <div
        className="pointer-events-none relative z-10 flex max-h-[85vh] w-full max-w-6xl flex-col items-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={src}
            className="pointer-events-auto relative h-[min(72vh,680px)] w-full min-h-[220px] sm:min-h-[300px]"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              unoptimized
              className="object-contain"
              sizes="90vw"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex w-full max-w-lg flex-col items-center gap-1 text-center text-white/90">
          {caption && (
            <p className="text-sm font-semibold tracking-wide">{caption}</p>
          )}
          {hasMultiple && (
            <p className="text-xs text-white/50">
              {index + 1} / {total}
            </p>
          )}
        </div>
      </div>

      {hasMultiple && (
        <NavButton
          direction="next"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute top-1/2 right-2 z-30 -translate-y-1/2 sm:right-4 md:right-8"
        />
      )}
    </motion.div>
  );
}
