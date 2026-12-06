import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { getPageHeroImage } from "@/lib/page-hero-images";
import { AccentDivider } from "@/components/ui/accent-divider";
import { cn } from "@/lib/cn";

type InnerPageHeroProps = {
  title?: string;
  breadcrumbs?: { label: string; href: string }[];
  /** Lookup key in `getPageHeroImage` (e.g. `bedrooms`, `projects`, `services`). */
  imageSlug?: string;
  imageSrc?: string;
  children?: ReactNode;
  className?: string;
};

export function InnerPageHero({
  title,
  breadcrumbs,
  imageSlug,
  imageSrc,
  children,
  className,
}: InnerPageHeroProps) {
  const bg = imageSrc ?? getPageHeroImage(imageSlug);

  return (
    <section
      className={cn(
        "relative flex min-h-[14rem] items-center justify-center overflow-hidden sm:min-h-[16rem] md:min-h-[18rem]",
        className
      )}
    >
      <Image
        src={bg}
        alt=""
        fill
        unoptimized
        className="object-cover object-center"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-dark/50" aria-hidden />

      <div className="container-site relative z-10 flex w-full max-w-7xl flex-col items-center justify-center px-4 py-10 text-center sm:px-6 sm:py-12">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-white/75 uppercase">
            {breadcrumbs.map((b, i) => (
              <span key={b.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-white/35" aria-hidden>/</span>}
                <Link
                  href={b.href}
                  className="transition-luxury hover:text-white"
                >
                  {b.label}
                </Link>
              </span>
            ))}
          </nav>
        )}

        {children ??
          (title ? (
            <div className="flex w-full flex-col items-center text-center">
              <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                <span className="inline-block">{title}</span>
              </h1>
              <div className="mt-7">
                <AccentDivider
                  variant="bar"
                  className="bg-white/90 opacity-100"
                />
              </div>
            </div>
          ) : null)}
      </div>
    </section>
  );
}
