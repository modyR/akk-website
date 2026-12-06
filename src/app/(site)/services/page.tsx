import Image from "next/image";
import type { Metadata } from "next";

import { InnerPageHero } from "@/components/site/InnerPageHero";
import { LuxuryOutlineButton } from "@/components/ui/luxury-outline-button";
import {
  getContractingServices,
  getDesignServices,
  getProcessSteps,
  getServicesPageCopy,
} from "@/lib/data";

export const metadata: Metadata = {
  title:
    "Design & Contracting Services: Architectural, Interior, Lighting design & More",
  description:
    "AKKAWI design and contracting services: architecture, interior design, 3D rendering, lighting, furniture, and contracting execution across Lebanon and the region.",
};

export default async function ServicesPage() {
  const [copy, designServices, processSteps, contracting] = await Promise.all([
    getServicesPageCopy(),
    getDesignServices(),
    getProcessSteps(),
    getContractingServices(),
  ]);

  return (
    <>
      <InnerPageHero imageSrc={copy.heroImage}>
        <h1 className="text-lg font-light leading-snug tracking-[0.08em] text-white uppercase sm:text-xl md:text-2xl">
          {copy.heroLine1}
          <span className="mt-3 block font-light sm:mt-4">{copy.heroLine2}</span>
        </h1>
        <div
          className="mx-auto mt-8 max-w-md border-t border-white/25"
          aria-hidden
        />
        <div className="mt-10">
          <LuxuryOutlineButton
            href="/projects"
            className="border-white text-white hover:border-white hover:bg-white hover:text-dark"
          >
            {copy.projectsCta}
          </LuxuryOutlineButton>
        </div>
      </InnerPageHero>

      <section className="border-t border-black/10 bg-light section-y">
        <div className="container-site max-w-7xl">
          <h2 className="mb-6 text-center text-2xl font-bold tracking-tight uppercase md:text-3xl">
            {copy.designHeading}
          </h2>
          <div className="font-[family-name:var(--font-body)] mx-auto mb-14 max-w-3xl space-y-4 text-center text-base leading-relaxed text-dark/90">
            <p>{copy.designIntro1}</p>
            <p>{copy.designIntro2}</p>
          </div>

          <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
            {designServices.map((s) => (
              <article
                key={s.title}
                className="bg-white shadow-card rounded-[var(--radius-card)] overflow-hidden transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-card-hover"
              >
                <div className="px-8 pt-8 pb-4 text-center md:text-left">
                  <h3 className="text-xl font-bold tracking-wide uppercase">
                    {s.title}
                  </h3>
                  <div
                    className="mx-auto mt-4 h-0.5 w-12 rounded-full bg-[var(--color-accent)] md:mx-0"
                    aria-hidden
                  />
                  <p className="text-muted mt-5 font-[family-name:var(--font-body)] leading-relaxed">
                    {s.description}
                  </p>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white section-y">
        <div className="container-site max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold tracking-tight uppercase md:text-3xl">
            {copy.processHeading}
          </h2>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            {processSteps.map((p) => (
              <div
                key={p.step}
                className="border-accent/80 border-l-[3px] pl-6 text-left"
              >
                <h4 className="text-primary text-xs font-bold tracking-[0.25em] uppercase">
                  {p.step}
                </h4>
                <p className="font-[family-name:var(--font-body)] mt-3 leading-relaxed text-dark/90">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-black/10 bg-light section-y">
        <div className="container-site max-w-5xl">
          <h2 className="text-center text-2xl font-bold tracking-tight uppercase md:text-3xl">
            {copy.contractingHeading}
          </h2>
          <div
            className="mx-auto mt-8 max-w-lg border-t border-black/20"
            aria-hidden
          />
          <div className="font-[family-name:var(--font-body)] mt-12 space-y-10 leading-relaxed text-dark/90">
            {contracting.map((c) => (
              <div key={c.title}>
                <h3 className="mb-3 text-center text-lg font-bold md:text-left">
                  {c.title}
                </h3>
                <p className="text-center md:text-left">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-site max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight uppercase md:text-3xl">
            {copy.ctaHeading}
          </h2>
          <div className="mt-10">
            <LuxuryOutlineButton href="/contact-us">
              {copy.ctaButton}
            </LuxuryOutlineButton>
          </div>
        </div>
      </section>
    </>
  );
}
