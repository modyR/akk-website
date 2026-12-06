// Central SEO helpers: site URL + JSON-LD structured data (SEO / AEO / GEO)
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://akkawidesignbuild.com").replace(/\/$/, "");
export const SITE_NAME = "AKKAWI Design & Build";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "AKKAWI",
  url: SITE_URL,
  description:
    "AKKAWI for architectural, interior, lighting and furniture design and execution. Specialized in home decoration.",
  knowsAbout: ["Interior design", "Architectural design", "Lighting design", "Furniture design", "Home decoration", "Design and build"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};
