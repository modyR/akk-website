"use client";

import Image from "next/image";

import { FadeIn } from "@/components/motion/fade-in";
import { AccentDivider } from "@/components/ui/accent-divider";

import type { BrandPartnerLogo } from "@/lib/data";

function LogoMarquee({ logos }: { logos: BrandPartnerLogo[] }) {
  const track = [...logos, ...logos];

  return (
    <div className="brand-marquee relative -mx-4 overflow-hidden motion-reduce:hidden sm:mx-0">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--color-light)] to-transparent sm:w-20 lg:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--color-light)] to-transparent sm:w-20 lg:w-32" />

      <div
        className="brand-marquee-track brand-marquee-left flex w-max items-center gap-14 py-6 sm:gap-16 md:gap-24 lg:gap-28"
        style={{ animationDuration: "55s" }}
      >
        {track.map((logo, i) => (
          <div
            key={`${logo.src}-${i}`}
            className="flex h-36 w-52 shrink-0 items-center justify-center sm:h-32 sm:w-48 md:h-36 md:w-56 lg:h-40 lg:w-64"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={256}
              height={128}
              unoptimized
              className="h-auto max-h-28 w-auto max-w-full object-contain sm:max-h-24 md:max-h-32 lg:max-h-36"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrandLogoCarousel({
  logos,
  eyebrow = "Our partners",
  heading = "Brands we work with",
}: {
  logos: BrandPartnerLogo[];
  eyebrow?: string;
  heading?: string;
}) {
  if (!logos.length) return null;

  return (
    <section
      className="bg-light section-y overflow-hidden"
      aria-labelledby="brand-partners-heading"
    >
      <div className="container-site max-w-7xl">
        <FadeIn className="mb-14 text-center md:mb-16">
          <p className="text-muted mb-4 text-xs font-bold tracking-[0.35em] uppercase">
            {eyebrow}
          </p>
          <h2
            id="brand-partners-heading"
            className="text-2xl font-bold tracking-tight md:text-3xl"
          >
            {heading}
          </h2>
          <div className="mt-6 flex justify-center">
            <AccentDivider />
          </div>
        </FadeIn>

        <LogoMarquee logos={logos} />

        {/* Reduced motion: static grid fallback */}
        <div className="hidden grid-cols-2 gap-x-6 gap-y-10 motion-reduce:grid sm:grid-cols-4">
          {logos.map((logo) => (
            <div
              key={`static-${logo.src}`}
              className="flex h-36 items-center justify-center sm:h-32 md:h-36"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={220}
                height={110}
                unoptimized
                className="h-auto max-h-28 w-auto max-w-full object-contain sm:max-h-24 md:max-h-32"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
