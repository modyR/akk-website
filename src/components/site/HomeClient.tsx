"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { FadeIn } from "@/components/motion/fade-in";
import { BrandLogoCarousel } from "@/components/site/BrandLogoCarousel";
import { SocialIcon } from "@/components/site/SocialIcon";
import { WhyChooseFeatures } from "@/components/site/WhyChooseFeatures";
import type { WhyChooseFeatureItem } from "@/components/site/WhyChooseFeatures";
import { SITE_LOGO } from "@/components/site/site-nav";
import { AccentDivider } from "@/components/ui/accent-divider";
import { LuxuryOutlineButton } from "@/components/ui/luxury-outline-button";

import type { BrandPartnerLogo, GalleryCategoryItem } from "@/lib/data";

type Social = { icon: string; href: string };

export type HomeCopy = {
  globalServicesTitle: string;
  globalServicesSubtitle: string;
  globalServicesCta: string;
  projectsCtaBg: string;
  projectsCtaTitle: string;
  projectsCtaButton: string;
  whyChooseHeading: string;
  whyChooseLink: string;
  quote: string;
  quoteAuthor: string;
  partnersEyebrow: string;
  partnersHeading: string;
  galleryCta: string;
  socialHeading: string;
};

export type HomeClientProps = {
  residential: GalleryCategoryItem[];
  commercial: GalleryCategoryItem[];
  whyChoose: WhyChooseFeatureItem[];
  brandPartners: BrandPartnerLogo[];
  copy: HomeCopy;
  socials: Social[];
};

const liftEase = [0.22, 1, 0.36, 1] as const;

export function HomeClient({
  residential,
  commercial,
  whyChoose,
  brandPartners,
  copy,
  socials,
}: HomeClientProps) {
  return (
    <>
      <section id="services" className="bg-white section-y">
        <div className="container-site max-w-7xl text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold tracking-tight md:text-[2.1rem]">
              {copy.globalServicesTitle}
            </h2>
            <p className="text-muted mx-auto mt-5 max-w-xl font-[family-name:var(--font-body)] text-lg leading-relaxed">
              {copy.globalServicesSubtitle}
            </p>
            <div className="mt-11">
              <LuxuryOutlineButton href="/services">
                {copy.globalServicesCta}
              </LuxuryOutlineButton>
            </div>
          </FadeIn>
        </div>
      </section>

      <section
        id="projects"
        className="relative min-h-[22rem] overflow-hidden sm:min-h-[26rem] md:min-h-[30rem]"
      >
        <Image
          src={copy.projectsCtaBg}
          alt=""
          fill
          unoptimized
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-dark/55" aria-hidden />
        <div className="container-site relative z-10 flex min-h-[22rem] max-w-7xl flex-col items-center justify-center py-20 text-center sm:min-h-[26rem] md:min-h-[30rem] md:py-28">
          <FadeIn>
            <AccentDivider
              variant="bar"
              className="bg-white/90 opacity-100"
            />
            <h2 className="text-balance mt-10 text-3xl font-bold tracking-tight text-white md:text-[2.1rem]">
              {copy.projectsCtaTitle}
            </h2>
            <div className="mt-11">
              <LuxuryOutlineButton
                href="/projects"
                className="border-white text-white hover:border-white hover:bg-white hover:text-dark"
              >
                {copy.projectsCtaButton}
              </LuxuryOutlineButton>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="about" className="bg-white section-y">
        <div className="container-site max-w-7xl">
          <div className="mb-10 text-center sm:mb-16 md:mb-20">
            <FadeIn>
              <Image
                src={SITE_LOGO}
                alt="AKKAWI"
                width={560}
                height={224}
                className="mx-auto mb-8 h-28 w-auto max-w-[min(100%,22rem)] object-contain sm:mb-10 sm:h-44 sm:max-w-[min(100%,28rem)] md:mb-12 md:h-52 lg:h-60"
              />
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                {copy.whyChooseHeading}
              </h3>
              <div className="mt-5 flex justify-center sm:mt-6">
                <AccentDivider />
              </div>
            </FadeIn>
          </div>
          <WhyChooseFeatures features={whyChoose} />
          <FadeIn className="mt-10 text-center sm:mt-14 md:mt-16">
            <Link
              href="/about-us"
              className="text-accent-deep hover:text-primary text-sm font-bold tracking-[0.28em] underline-offset-[6px] transition-luxury hover:underline"
            >
              {copy.whyChooseLink}
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="bg-light py-16 md:py-24">
        <div className="container-site max-w-4xl text-center">
          <FadeIn>
            <blockquote className="text-dark/85 text-xl leading-[1.65] font-light italic md:text-2xl md:leading-[1.55]">
              &ldquo;{copy.quote}&rdquo;
            </blockquote>
            <div className="mt-10 flex justify-center">
              <AccentDivider />
            </div>
            <p className="text-muted mt-8 text-xs font-bold tracking-[0.35em] uppercase">
              {copy.quoteAuthor}
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="bg-white py-10 md:py-14" aria-hidden="true" />

      <BrandLogoCarousel
        logos={brandPartners}
        eyebrow={copy.partnersEyebrow}
        heading={copy.partnersHeading}
      />

      <section id="gallery" className="bg-white section-y">
        <div className="container-site max-w-7xl">
          <FadeIn className="scrollbar-none mb-14 -mx-1 flex flex-nowrap justify-center gap-7 overflow-x-auto px-1 sm:mx-0 sm:gap-10 sm:overflow-visible sm:px-0 md:mb-16">
            {residential.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-dark/55 hover:text-accent-deep shrink-0 whitespace-nowrap text-xs font-bold tracking-[0.22em] transition-luxury hover:text-[var(--color-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </FadeIn>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-8">
            {residential.map((item, idx) => (
              <motion.div
                key={item.label}
                className="group cursor-pointer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, ease: liftEase }}
              >
                <Link href={item.href} className="block">
                  <div className="shadow-card relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-card-hover">
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      unoptimized
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : "low"}
                      className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="px-1 pt-5 text-center">
                    <p className="text-muted font-[family-name:var(--font-body)] text-sm leading-relaxed italic">
                      {item.desc}
                    </p>
                    <span className="text-accent-deep hover:text-primary mt-4 inline-block text-xs font-bold tracking-[0.22em] transition-luxury">
                      {item.cta}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light section-y">
        <div className="container-site max-w-7xl">
          <FadeIn className="scrollbar-none mb-14 -mx-1 flex flex-nowrap justify-center gap-7 overflow-x-auto px-1 sm:mx-0 sm:gap-10 sm:overflow-visible sm:px-0 md:mb-16">
            {commercial.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-dark/55 hover:text-accent-deep shrink-0 whitespace-nowrap text-xs font-bold tracking-[0.22em] transition-luxury hover:text-[var(--color-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </FadeIn>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-10">
            {commercial.map((item) => (
              <motion.div
                key={item.label}
                className="group cursor-pointer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, ease: liftEase }}
              >
                <Link href={item.href} className="block">
                  <div className="shadow-card relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:shadow-card-hover">
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="px-1 pt-5 text-center">
                    <p className="text-muted font-[family-name:var(--font-body)] text-sm leading-relaxed italic">
                      {item.desc}
                    </p>
                    <span className="text-accent-deep hover:text-primary mt-4 inline-block text-xs font-bold tracking-[0.22em] transition-luxury">
                      {item.cta}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <FadeIn className="mt-14 text-center md:mt-16">
            <LuxuryOutlineButton href="/designs">
              {copy.galleryCta}
            </LuxuryOutlineButton>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-site max-w-7xl text-center">
          <FadeIn>
            <h3 className="text-muted mb-10 text-xs font-bold tracking-[0.35em] uppercase">
              {copy.socialHeading}
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-dark/15 text-dark/60 hover:border-accent hover:bg-accent/10 hover:text-dark flex h-11 w-11 items-center justify-center rounded-full border transition-luxury hover:border-[var(--color-accent)]"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
