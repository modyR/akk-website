/** Brand logo served from `public/logo.png` */
export const SITE_LOGO = "/logo.png";

/** Hero background video in `public/` */
export const HERO_VIDEO = "/Maher Akkawi - Final Render v2_Potfolio.mp4";

/** Home “From conception to perfection” section background */
export const PROJECTS_CTA_BG =
  "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718839/akkawi-website/usghai2yainv3esfqlwl.jpg";

export type NavChild = { label: string; href: string };

export type NavLink =
  | { label: string; href: string; children?: undefined }
  | { label: string; href: string; children: NavChild[] };

export const NAV_LINKS: NavLink[] = [
  { label: "SERVICES", href: "/services" },
  { label: "PROJECTS", href: "/projects" },
  {
    label: "GALLERY",
    href: "/designs",
    children: [
      { label: "BEDROOMS", href: "/bedrooms" },
      { label: "BATHROOMS", href: "/bathrooms" },
      { label: "LIVING ROOMS", href: "/living-rooms" },
      { label: "KITCHENS", href: "/kitchens" },
      { label: "RESTAURANTS", href: "/restaurants" },
      { label: "OFFICES", href: "/offices" },
      { label: "RETAIL", href: "/retail" },
    ],
  },
  { label: "ABOUT", href: "/about-us" },
  { label: "CONTACT", href: "/contact-us" },
  { label: "CAREERS", href: "/careers" },
];

export const CONTACT = {
  email: "info@bcdlb.com",
  phones: [
    { href: "tel:+96170234431", display: "+961 70 234 431" },
  ],
} as const;

export const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: "facebook",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "linkedin",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/+96170234431",
    icon: "whatsapp",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: "youtube",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/",
    icon: "tiktok",
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/",
    icon: "pinterest",
  },
  {
    label: "Behance",
    href: "https://www.behance.net/",
    icon: "behance",
  },
] as const;
