import galleryImages from "@/lib/extracted-gallery-images.json";
import { PROJECTS_CTA_BG } from "@/components/site/site-nav";

type GallerySlug = keyof typeof galleryImages;

const PAGE_HERO_OVERRIDES: Record<string, string> = {
  services:
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/ae2eaojtjijmxlvuzj1d.jpg",
  careers:
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/jfvlcr2vs0ab8nkn0e53.jpg",
  contact: PROJECTS_CTA_BG,
  designs:
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718836/akkawi-website/enddbzxrf0ypyxskewej.jpg",
  default: PROJECTS_CTA_BG,
};

/** Background image for inner-page heroes (per route slug). */
export function getPageHeroImage(slug?: string): string {
  if (!slug) return PAGE_HERO_OVERRIDES.default;

  if (slug in PAGE_HERO_OVERRIDES) {
    return PAGE_HERO_OVERRIDES[slug];
  }

  const gallery = galleryImages[slug as GallerySlug];
  if (gallery?.length) {
    return gallery[0];
  }

  return PAGE_HERO_OVERRIDES.default;
}
