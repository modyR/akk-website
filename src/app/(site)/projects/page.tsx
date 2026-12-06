import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getPageHeroUrl, getProjectGallery, getProjectsPageCopy } from "@/lib/data";

export default async function ProjectsPage() {
  const [{ urls, labels }, copy] = await Promise.all([
    getProjectGallery(),
    getProjectsPageCopy(),
  ]);
  const alts = urls.map((_, i) => `Project ${i + 1}`);
  const heroImage =
    (await getPageHeroUrl("projects")) || urls[0] || "";

  return (
    <>
      <InnerPageHero title={copy.heroTitle} imageSrc={heroImage} />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-muted mb-2 font-[family-name:var(--font-body)] text-lg italic">
            {copy.tagline}
          </p>
          <p className="font-[family-name:var(--font-body)]">{copy.subtitle}</p>
        </div>
      </section>

      <section className="bg-light pb-20 md:pb-28">
        <GalleryGrid
          images={urls}
          alts={alts}
          labels={labels}
          showCaptions
        />
      </section>
    </>
  );
}
