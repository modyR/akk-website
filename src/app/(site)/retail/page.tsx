import { GalleryGrid } from "@/components/site/GalleryGrid";
import { InnerPageHero } from "@/components/site/InnerPageHero";
import { getGalleryImages, getPageHeroUrl } from "@/lib/data";

export default async function RetailPage() {
  const { urls, labels } = await getGalleryImages("retail");
  const alts = urls.map((_, i) => `Retail interior design ${i + 1}`);
  const heroImage = urls[0] ?? (await getPageHeroUrl("retail"));

  return (
    <>
      <InnerPageHero
        title="RETAIL"
        imageSrc={heroImage}
        breadcrumbs={[{ label: "Gallery", href: "/designs" }]}
      />
      <section className="bg-light py-12 md:py-16">
        <GalleryGrid images={urls} alts={alts} labels={labels} />
      </section>
    </>
  );
}
