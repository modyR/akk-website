import { prisma } from "@/lib/prisma";
import {
  CONTACT,
  extracted,
  FALLBACK_BRAND_PARTNERS,
  FALLBACK_COMMERCIAL,
  FALLBACK_CONTRACTING,
  FALLBACK_DESIGN_SERVICES,
  FALLBACK_LOCATIONS,
  FALLBACK_PROCESS_STEPS,
  FALLBACK_PROJECT_LABELS,
  FALLBACK_RESIDENTIAL,
  FALLBACK_TESTIMONIALS,
  FALLBACK_WHY_CHOOSE,
  SOCIALS,
} from "@/lib/cms-fallbacks";
import { CMS_DEFAULTS } from "@/lib/cms-defaults";
import { NAV_LINKS, type NavLink } from "@/components/site/site-nav";

export type GalleryCategoryItem = {
  label: string;
  href: string;
  slug: string;
  image: string;
  desc: string;
  cta: string;
  type: string;
};

export type GalleryImageItem = {
  url: string;
  label: string;
};

export type Pillar = {
  title: string;
  body?: string[];
  list?: string[];
};

export type SocialLink = { icon: string; href: string; label?: string };
export type PhoneLink = { href: string; display: string };

export type BrandPartnerLogo = {
  src: string;
  alt: string;
};

async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV === "production") {
      console.error(
        "[cms] DATABASE_URL is missing — serving static fallbacks. Add DATABASE_URL in Vercel and redeploy."
      );
    }
    return fallback;
  }
  try {
    return await fn();
  } catch (err) {
    console.error("[cms] Database query failed:", err);
    return fallback;
  }
}

function cmsDefault(key: string): string {
  return CMS_DEFAULTS[key] ?? "";
}

/** Treat empty DB values as missing so fallbacks apply. */
function orFallback(value: string | null | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

export async function getWhyChooseFeatures() {
  return safeQuery(
    async () => {
      const rows = await prisma.whyChooseFeature.findMany({
        orderBy: { order: "asc" },
      });
      return rows.length
        ? rows.map((r) => ({ title: r.title, desc: r.desc }))
        : FALLBACK_WHY_CHOOSE;
    },
    FALLBACK_WHY_CHOOSE
  );
}

export async function getBrandPartners(): Promise<BrandPartnerLogo[]> {
  return safeQuery(
    async () => {
      const rows = await prisma.brandPartner.findMany({
        orderBy: { order: "asc" },
      });
      if (!rows.length) return FALLBACK_BRAND_PARTNERS;
      return rows
        .filter((r) => r.image?.trim())
        .map((r, i) => ({
          src: r.image.trim(),
          alt: r.name?.trim() || `Partner brand ${i + 1}`,
        }));
    },
    FALLBACK_BRAND_PARTNERS
  );
}

export async function getTestimonials() {
  return safeQuery(
    async () => {
      const rows = await prisma.testimonial.findMany({
        orderBy: { order: "asc" },
      });
      return rows.length
        ? rows.map((r) => ({ quote: r.quote, author: r.author }))
        : FALLBACK_TESTIMONIALS;
    },
    FALLBACK_TESTIMONIALS
  );
}

async function fetchGalleryCategories(
  type?: "residential" | "commercial",
  listFor?: "home" | "designs"
) {
  return safeQuery(
    async () => {
      const where: { type?: string; order?: { lt?: number; gte?: number } } = {};
      if (type) where.type = type;
      if (listFor === "home") where.order = { lt: 10 };
      if (listFor === "designs") where.order = { gte: 10 };

      const rows = await prisma.galleryCategory.findMany({
        where,
        orderBy: { order: "asc" },
      });
      if (!rows.length) {
        if (listFor === "designs") return [];
        return type === "commercial"
          ? FALLBACK_COMMERCIAL
          : type === "residential"
            ? FALLBACK_RESIDENTIAL
            : [...FALLBACK_RESIDENTIAL, ...FALLBACK_COMMERCIAL];
      }
      return rows.map((r) => ({
        label: r.label,
        href: r.href,
        slug: r.slug,
        image: r.image,
        desc: r.desc,
        cta: r.cta,
        type: r.type,
      }));
    },
    listFor === "designs"
      ? []
      : type === "commercial"
        ? FALLBACK_COMMERCIAL
        : type === "residential"
          ? FALLBACK_RESIDENTIAL
          : [...FALLBACK_RESIDENTIAL, ...FALLBACK_COMMERCIAL]
  );
}

export async function getResidentialCategories() {
  return fetchGalleryCategories("residential", "home");
}

export async function getCommercialCategories() {
  return fetchGalleryCategories("commercial", "home");
}

export async function getDesignsGalleryCategories() {
  return fetchGalleryCategories(undefined, "designs");
}

export async function getGalleryImages(slug: string): Promise<{
  urls: string[];
  labels: string[];
}> {
  return safeQuery(
    async () => {
      const rows = await prisma.galleryImage.findMany({
        where: { slug },
        orderBy: { order: "asc" },
      });
      if (rows.length) {
        return {
          urls: rows.map((r) => r.url),
          labels: rows.map((r) => r.label),
        };
      }
      const jsonList = extracted[slug as keyof typeof extracted];
      const urls = Array.isArray(jsonList) ? jsonList : [];
      return { urls, labels: urls.map(() => "") };
    },
    {
      urls:
        (extracted[slug as keyof typeof extracted] as string[] | undefined) ??
        [],
      labels: [],
    }
  );
}

export async function getDesignServices() {
  return safeQuery(
    async () => {
      const rows = await prisma.designService.findMany({
        orderBy: { order: "asc" },
      });
      return rows.length
        ? rows.map((r) => ({
            title: r.title,
            description: r.description,
            image: r.image,
          }))
        : FALLBACK_DESIGN_SERVICES;
    },
    FALLBACK_DESIGN_SERVICES
  );
}

export async function getProcessSteps() {
  return safeQuery(
    async () => {
      const rows = await prisma.processStep.findMany({
        orderBy: { order: "asc" },
      });
      return rows.length
        ? rows.map((r) => ({ step: r.step, text: r.text }))
        : FALLBACK_PROCESS_STEPS;
    },
    FALLBACK_PROCESS_STEPS
  );
}

export async function getContractingServices() {
  return safeQuery(
    async () => {
      const rows = await prisma.contractingService.findMany({
        orderBy: { order: "asc" },
      });
      return rows.length
        ? rows.map((r) => ({
            title: r.title,
            description: r.description,
          }))
        : FALLBACK_CONTRACTING;
    },
    FALLBACK_CONTRACTING
  );
}

export async function getProjectGallery() {
  const { urls, labels: dbLabels } = await getGalleryImages("projects");
  const labels = dbLabels.some((l) => l)
    ? dbLabels
    : FALLBACK_PROJECT_LABELS.slice(0, urls.length);
  return { urls, labels };
}

export async function getCareer() {
  return safeQuery(
    async () => {
      const row = await prisma.career.findFirst({
        where: { active: true },
        orderBy: { id: "desc" },
      });
      if (!row) return null;
      return { jobTitle: row.jobTitle, content: row.content };
    },
    null
  );
}

export async function getSiteContentValue(
  key: string,
  fallback?: string
): Promise<string> {
  const fb = fallback ?? cmsDefault(key);
  return safeQuery(
    async () => {
      const row = await prisma.siteContent.findUnique({ where: { key } });
      return orFallback(row?.value, fb);
    },
    fb
  );
}

export async function getAboutPageContent() {
  const heroImage = await getSiteContentValue("about.hero_image");
  const heading = await getSiteContentValue(
    "about.heading",
    "About Akkawi for Contracting & Design"
  );
  const paragraph1 = await getSiteContentValue(
    "about.paragraph1",
    "AKKAWI is a multidisciplinary contracting and design company that provides a wide array of global design and contracting services. At AKKAWI, we firmly believe that the exceptional design we provide helps our clients live better and rejoice the spaces they are spending time in. Behind every project by AKKAWI is a team of dedicated, experienced, and detail-oriented architects and engineers who are delivering creative designs and well executed on-site projects."
  );
  const paragraph2 = await getSiteContentValue(
    "about.paragraph2",
    "The only expectation from AKKAWI is distinction in everything that we do! We plan, design, and execute all what is required to make your space ideal. With our expanse services that extend globally, celebrating styles and different clients' needs has made us more involved in our journey into tailoring our client's visions into reality."
  );
  const catalogUrl = await getSiteContentValue(
    "about.catalog_url",
    "https://irp.cdn-website.com/337d24fb/files/uploaded/AKKAWI%20Company%20Profile.pdf"
  );
  const pillarsJson = await getSiteContentValue("about.pillars");
  let pillars: Pillar[] = [];
  try {
    pillars = JSON.parse(pillarsJson) as Pillar[];
  } catch {
    pillars = [];
  }
  return {
    heroImage,
    heading,
    paragraph1,
    paragraph2,
    catalogUrl,
    catalogButton: await getSiteContentValue("about.catalog_button"),
    pillarsHeading: await getSiteContentValue("about.pillars_heading"),
    testimonialsEyebrow: await getSiteContentValue("about.testimonials_eyebrow"),
    testimonialsHeading: await getSiteContentValue("about.testimonials_heading"),
    pillars,
  };
}

export async function getHomePageCopy() {
  return {
    globalServicesTitle: await getSiteContentValue("home.global_services_title"),
    globalServicesSubtitle: await getSiteContentValue("home.global_services_subtitle"),
    globalServicesCta: await getSiteContentValue("home.global_services_cta"),
    projectsCtaBg: await getSiteContentValue("home.projects_cta_bg"),
    projectsCtaTitle: await getSiteContentValue("home.projects_cta_title"),
    projectsCtaButton: await getSiteContentValue("home.projects_cta_button"),
    whyChooseHeading: await getSiteContentValue("home.why_choose_heading"),
    whyChooseLink: await getSiteContentValue("home.why_choose_link"),
    quote: await getSiteContentValue("home.quote"),
    quoteAuthor: await getSiteContentValue("home.quote_author"),
    partnersEyebrow: await getSiteContentValue("home.partners_eyebrow"),
    partnersHeading: await getSiteContentValue("home.partners_heading"),
    galleryCta: await getSiteContentValue("home.gallery_cta"),
    socialHeading: await getSiteContentValue("home.social_heading"),
    heroVideo: await getSiteContentValue("site.hero_video"),
  };
}

export async function getHeroVideoUrl() {
  return getSiteContentValue("site.hero_video");
}

export async function getProjectsCtaBg() {
  return getSiteContentValue("home.projects_cta_bg");
}

export async function getNavLinks(): Promise<NavLink[]> {
  const json = await getSiteContentValue("nav.links");
  try {
    const parsed = JSON.parse(json) as NavLink[];
    if (parsed.length) return parsed;
  } catch {
    /* fallback */
  }
  return [...NAV_LINKS];
}

export async function getSiteBranding() {
  return {
    logoUrl: await getSiteContentValue("site.logo_url"),
    whatsappUrl: await getSiteContentValue("site.whatsapp_url"),
  };
}

export async function getPageHeroUrl(slug?: string): Promise<string> {
  if (slug) {
    const cmsKey = `hero.${slug}`;
    if (CMS_DEFAULTS[cmsKey]) {
      return getSiteContentValue(cmsKey);
    }
    const urls = extracted[slug as keyof typeof extracted];
    if (Array.isArray(urls) && urls[0]) return urls[0];
  }
  return getSiteContentValue("hero.default");
}

export async function getFooterData() {
  const contactSection = await safeQuery(
    () => prisma.contactSection.findFirst(),
    null
  );
  const locationsJson = await getSiteContentValue("footer.locations", "");
  let locations: string[] = FALLBACK_LOCATIONS;
  if (locationsJson) {
    try {
      const parsed = JSON.parse(locationsJson) as string[];
      if (parsed.length) locations = parsed;
    } catch {
      /* keep fallback */
    }
  } else if (contactSection?.locations) {
    const locs = contactSection.locations as { name?: string }[];
    if (Array.isArray(locs) && locs.length) {
      locations = locs.map((l) => l.name ?? "").filter(Boolean);
    }
  }
  const socialsJson = await getSiteContentValue("footer.socials", "");
  let socials: SocialLink[] = SOCIALS.map((s) => ({
    icon: s.icon,
    href: s.href,
    label: s.label,
  }));
  if (socialsJson) {
    try {
      const parsed = JSON.parse(socialsJson) as SocialLink[];
      if (parsed.length) socials = parsed;
    } catch {
      /* keep fallback */
    }
  }
  const email = await getSiteContentValue("contact.email", CONTACT.email);
  const phonesJson = await getSiteContentValue("contact.phones", "");
  let phones: PhoneLink[] = CONTACT.phones.map((p) => ({
    href: p.href,
    display: p.display,
  }));
  if (phonesJson) {
    try {
      const parsed = JSON.parse(phonesJson) as PhoneLink[];
      if (parsed.length) phones = parsed;
    } catch {
      /* keep fallback */
    }
  }
  return {
    locations,
    socials,
    email,
    phones,
    locateHeading: await getSiteContentValue("footer.locate_heading"),
    contactHeading: await getSiteContentValue("footer.contact_heading"),
    emailLabel: await getSiteContentValue("footer.email_label"),
  };
}

export async function getServicesPageCopy() {
  return {
    heroImage: await getSiteContentValue("services.hero_image"),
    heroLine1: await getSiteContentValue("services.hero_line1"),
    heroLine2: await getSiteContentValue("services.hero_line2"),
    projectsCta: await getSiteContentValue("services.projects_cta"),
    designHeading: await getSiteContentValue("services.design_heading"),
    designIntro1: await getSiteContentValue("services.design_intro1"),
    designIntro2: await getSiteContentValue("services.design_intro2"),
    processHeading: await getSiteContentValue("services.process_heading"),
    contractingHeading: await getSiteContentValue("services.contracting_heading"),
    ctaHeading: await getSiteContentValue("services.cta_heading"),
    ctaButton: await getSiteContentValue("services.cta_button"),
  };
}

export async function getContactPageCopy() {
  let serviceOptions: string[] = [];
  try {
    serviceOptions = JSON.parse(
      await getSiteContentValue("contact.service_options")
    ) as string[];
  } catch {
    serviceOptions = [];
  }
  return {
    heroTitle: await getSiteContentValue("contact.hero_title"),
    heroImage: await getSiteContentValue("contact.hero_image"),
    eyebrow: await getSiteContentValue("contact.eyebrow"),
    heading: await getSiteContentValue("contact.heading"),
    contactHeading: await getSiteContentValue("contact.contact_heading"),
    followHeading: await getSiteContentValue("contact.follow_heading"),
    whatsappText: await getSiteContentValue("contact.whatsapp_text"),
    serviceOptions,
  };
}

export async function getCareersPageCopy() {
  return {
    heroTitle: await getSiteContentValue("careers.hero_title"),
    heroImage: await getSiteContentValue("careers.hero_image"),
    applyEyebrow: await getSiteContentValue("careers.apply_eyebrow"),
    applyHeading: await getSiteContentValue("careers.apply_heading"),
  };
}

export async function getDesignsPageCopy() {
  return {
    heroTitle: await getSiteContentValue("designs.hero_title"),
    heroImage: await getSiteContentValue("designs.hero_image"),
    intro: await getSiteContentValue("designs.intro"),
  };
}

export async function getProjectsPageCopy() {
  return {
    heroTitle: await getSiteContentValue("projects.hero_title"),
    tagline: await getSiteContentValue("projects.tagline"),
    subtitle: await getSiteContentValue("projects.subtitle"),
  };
}

/** @deprecated use getDesignsPageCopy */
export async function getDesignsIntro() {
  return getSiteContentValue("designs.intro");
}

/** @deprecated use getProjectsPageCopy */
export async function getProjectsIntro() {
  return {
    tagline: await getSiteContentValue("projects.tagline"),
    subtitle: await getSiteContentValue("projects.subtitle"),
  };
}
