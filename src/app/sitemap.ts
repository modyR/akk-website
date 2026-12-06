import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Mirrors the routes under src/app/(site)
const ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/about-us", priority: 0.8 },
  { path: "/services", priority: 0.8 },
  { path: "/projects", priority: 0.9 },
  { path: "/designs", priority: 0.8 },
  { path: "/kitchens", priority: 0.7 },
  { path: "/bedrooms", priority: 0.7 },
  { path: "/bathrooms", priority: 0.7 },
  { path: "/living-rooms", priority: 0.7 },
  { path: "/offices", priority: 0.7 },
  { path: "/retail", priority: 0.7 },
  { path: "/restaurants", priority: 0.7 },
  { path: "/careers", priority: 0.5 },
  { path: "/contact-us", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }));
}
