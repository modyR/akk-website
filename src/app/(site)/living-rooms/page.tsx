import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function LivingRoomsPage() {
  const { urls, labels } = await getGalleryImages("living-rooms");
  const alts = urls.map((_, i) => `Living room interior ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("living-rooms"));

  return (
    <>
      <InnerPageHero
        title="LIVING ROOMS"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
