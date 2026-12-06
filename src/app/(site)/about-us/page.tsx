import Image from "next/image";
import type { Metadata } from "next";

import { TestimonialsSection } from "@/components/site/TestimonialsSection";
import { VisionMissionValues } from "@/components/site/VisionMissionValues";
import { CMS_DEFAULTS } from "@/lib/cms-defaults";
import { getAboutPageContent, getTestimonials } from "@/lib/data";

export const metadata: Metadata = {
  title:
    "ABOUT AKKAWI - FROM CONCEPTION TO PERFECTION. Interior Design and Architecture",
  description:
    "About Akkawi for Contracting & Design: multidisciplinary interior design, architecture, and contracting across the region.",
};

export default async function AboutPage() {
  const [content, testimonials] = await Promise.all([
    getAboutPageContent(),
    getTestimonials(),
  ]);

  const heroImage =
    content.heroImage.trim() || CMS_DEFAULTS["about.hero_image"] || "";

  return (
    <>
      <section className="relative md:min-h-[min(92vh,960px)]">
        <div className="relative h-52 w-full md:absolute md:inset-0 md:h-full">
          {heroImage ? (
            <Image
              src={heroImage}
              alt=""
              fill
              priority
              unoptimized
              className="object-cover object-center"
              sizes="100vw"
            />
          ) : null}
        </div>

        <div className="relative z-10 flex min-h-0 flex-col md:min-h-[min(92vh,960px)] md:flex-row">
          <div className="box-border flex w-full flex-col justify-center bg-white px-6 py-10 md:w-[58%] md:max-w-[720px] md:bg-white/90 md:px-10 md:py-16 md:backdrop-blur-sm lg:px-14 xl:px-20">
            <div className="mb-6 h-0.5 w-12 shrink-0 bg-black" aria-hidden />
            <h1 className="text-lg font-light tracking-[0.12em] text-black uppercase sm:text-xl md:text-2xl md:leading-snug lg:text-[1.75rem]">
              {content.heading}
            </h1>
            <div className="font-[family-name:var(--font-body)] mt-8 space-y-6 text-left text-base leading-relaxed text-black/90">
              <p className="text-justify">{content.paragraph1}</p>
              <p className="text-justify">{content.paragraph2}</p>
            </div>
            <a
              href={content.catalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-luxury mt-10 inline-flex w-fit items-center bg-black px-10 py-3.5 text-sm font-semibold tracking-wide text-white hover:bg-black/85"
            >
              {content.catalogButton}
            </a>
          </div>
          <div className="hidden min-h-0 flex-1 md:block" aria-hidden />
        </div>
      </section>

      <VisionMissionValues
        pillars={content.pillars}
        heading={content.pillarsHeading}
      />
      <TestimonialsSection
        testimonials={testimonials}
        eyebrow={content.testimonialsEyebrow}
        heading={content.testimonialsHeading}
      />
    </>
  );
}
