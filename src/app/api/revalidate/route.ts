import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

const ALL_TAGS = [
  "site-content",
  "about-page",
  "footer-data",
  "why-choose-features",
  "testimonials",
  "gallery-categories",
  "gallery-images",
  "design-services",
  "process-steps",
  "contracting-services",
  "career",
  "home-page-copy",
  "services-page-copy",
  "contact-page-copy",
  "careers-page-copy",
  "designs-page-copy",
  "projects-page-copy",
  "nav-links",
  "site-branding",
  "hero-video",
  "project-gallery",
  "projects-intro",
  "designs-intro",
];

/** All marketing routes — path revalidation refreshes statically generated pages. */
const ALL_PATHS = [
  "/",
  "/about-us",
  "/services",
  "/projects",
  "/designs",
  "/contact-us",
  "/careers",
  "/bedrooms",
  "/bathrooms",
  "/living-rooms",
  "/kitchens",
  "/restaurants",
  "/offices",
  "/retail",
];

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-revalidate-secret");

  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  for (const tag of ALL_TAGS) {
    revalidateTag(tag, { expire: 0 });
  }

  for (const path of ALL_PATHS) {
    revalidatePath(path);
  }

  return NextResponse.json({
    revalidated: true,
    tags: ALL_TAGS.length,
    paths: ALL_PATHS.length,
  });
}
