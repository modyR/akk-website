import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function RestaurantsPage() {
  const { urls, labels } = await getGalleryImages("restaurants");
  const alts = urls.map((_, i) => `Restaurant interior design ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("restaurants"));

  return (
    <>
      <InnerPageHero
        title="RESTAURANTS"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
