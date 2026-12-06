import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function BathroomsPage() {
  const { urls, labels } = await getGalleryImages("bathrooms");
  const alts = urls.map((_, i) => `Bathroom interior design ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("bathrooms"));

  return (
    <>
      <InnerPageHero
        title="BATHROOMS"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
