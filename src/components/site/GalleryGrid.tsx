"use client";

import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCallback, useState } from "react";

import { ImageLightbox } from "./ImageLightbox";

export type GalleryGridProps = {
  images: string[];
  alts: string[];
  labels?: string[];
  showCaptions?: boolean;
};

export function GalleryGrid({
  images,
  alts,
  labels,
  showCaptions = false,
}: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleIndexChange = useCallback((next: number) => {
    setLightboxIndex(next);
  }, []);

  return (
    <>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, i) => (
          <figure
            key={`${src}-${i}`}
            className={showCaptions ? "bg-white shadow-sm" : undefined}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-black/5 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:outline-none"
              aria-label={`View ${alts[i]}`}
            >
              <Image
                src={src}
                alt={alts[i]}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />
            </button>
            {showCaptions && labels?.[i] && (
              <figcaption className="p-4 text-center text-sm font-bold tracking-wide">
                {labels[i]}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <ImageLightbox
            images={images}
            alts={alts}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onIndexChange={handleIndexChange}
            caption={
              showCaptions && labels?.[lightboxIndex]
                ? labels[lightboxIndex]
                : undefined
            }
          />
        )}
      </AnimatePresence>
    </>
  );
}
