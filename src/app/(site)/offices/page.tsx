import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function OfficesPage() {
  const { urls, labels } = await getGalleryImages("offices");
  const alts = urls.map((_, i) => `Office interior design ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("offices"));

  return (
    <>
      <InnerPageHero
        title="OFFICES"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
