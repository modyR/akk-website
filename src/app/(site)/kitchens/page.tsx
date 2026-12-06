import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function KitchensPage() {
  const { urls, labels } = await getGalleryImages("kitchens");
  const alts = urls.map((_, i) => `Kitchen interior design ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("kitchens"));

  return (
    <>
      <InnerPageHero
        title="KITCHENS"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
