import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function BedroomsPage() {
  const { urls, labels } = await getGalleryImages("bedrooms");
  const alts = urls.map((_, i) => `Bedroom interior design ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("bedrooms"));

  return (
    <>
      <InnerPageHero
        title="BEDROOMS"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
