/** Static fallbacks when DB is empty or unavailable (build / first run). */

import extracted from "@/lib/extracted-gallery-images.json";
import { CONTACT, PROJECTS_CTA_BG, SOCIALS } from "@/components/site/site-nav";

export const FALLBACK_WHY_CHOOSE = [
  { title: "Experienced Design Team", desc: "With you at all times." },
  { title: "Close Attention to Details", desc: "And a touch of luxury." },
  { title: "Creative Designs", desc: "Reflecting your needs." },
  { title: "High Quality of Work", desc: "Will always be our habit." },
];

export const FALLBACK_TESTIMONIALS = [
  {
    quote:
      "There is no doubt that AKKAWI is one of the most professional companies in the region.",
    author: "DR. MOHAMAD HOURI",
  },
  {
    quote:
      "Thank you for your amazing design! We realized that our project was smooth with all of AKKAWI's supervision and guidance.",
    author: "LAMA NASSAR",
  },
  {
    quote:
      "I recently worked with AKKAWI to design my office in Kuwait. The design, material selection, and rendering were outstanding.",
    author: "AHMAD SABBAH",
  },
  {
    quote:
      "The Service at AKKAWI is Exceptional. The staff has a wonderful eye for details, and was able to transform my vague ideas into tangible realities.",
    author: "NADER STOUHI",
  },
];

export const FALLBACK_RESIDENTIAL = [
  {
    label: "LIVING ROOMS",
    href: "/living-rooms",
    slug: "living-rooms",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718836/akkawi-website/enddbzxrf0ypyxskewej.jpg",
    desc: "We help you create your luxurious home; a home that is bound to impress.",
    cta: "View more",
    type: "residential",
  },
  {
    label: "BEDROOMS",
    href: "/bedrooms",
    slug: "bedrooms",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718826/akkawi-website/v229zhywfvwp1our21vy.jpg",
    desc: "Your comfort is our prime responsibility, all the while efficiently managing your space!",
    cta: "Learn more",
    type: "residential",
  },
  {
    label: "BATHROOMS",
    href: "/bathrooms",
    slug: "bathrooms",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718871/akkawi-website/ksbgxsdkgwbt5xswlnxb.png",
    desc: "Prestigious designs for all spaces.",
    cta: "Check it out",
    type: "residential",
  },
  {
    label: "KITCHENS",
    href: "/kitchens",
    slug: "kitchens",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718851/akkawi-website/zixfs7qpl6assrudi0t2.png",
    desc: "Kitchens are made for bringing families together.",
    cta: "View more",
    type: "residential",
  },
];

export const FALLBACK_COMMERCIAL = [
  {
    label: "RESTAURANTS",
    href: "/restaurants",
    slug: "restaurants",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718857/akkawi-website/eec3t3veenoh7y9r4dme.jpg",
    desc: "Creative designs for all dining concepts!",
    cta: "Learn more",
    type: "commercial",
  },
  {
    label: "OFFICES",
    href: "/offices",
    slug: "offices",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/jfvlcr2vs0ab8nkn0e53.jpg",
    desc: "Cubicles, open space or low partitions. We cover designs for all!",
    cta: "View more",
    type: "commercial",
  },
  {
    label: "RETAIL",
    href: "/retail",
    slug: "retail",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718862/akkawi-website/drtw52cfwzvyua3ceg6t.jpg",
    desc: "In-store concepts that attract your attention!",
    cta: "Check it out",
    type: "commercial",
  },
];

export const FALLBACK_DESIGN_SERVICES = [
  {
    title: "Architecture",
    description:
      "We plan and design architectural spaces, villas, and buildings.",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/ae2eaojtjijmxlvuzj1d.jpg",
  },
  {
    title: "Interior Design",
    description: "We listen, we create, you enjoy!",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/qvxjd3iwwm6ixpjvguf7.jpg",
  },
  {
    title: "Material Selection & Detailing",
    description:
      "We guide our clients and provide them with the best chosen material properties and themes.",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/wiaehzorjadfnyicxmov.jpg",
  },
  {
    title: "High Quality 3D Rendering",
    description:
      "We issue 2D and 3D computer generated photorealistic images to help our clients visualize their final output.",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718857/akkawi-website/eec3t3veenoh7y9r4dme.jpg",
  },
  {
    title: "Lighting",
    description:
      "We study the full natural light effect and artificial lighting needs to achieve functionality and aesthetics.",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718871/akkawi-website/ksbgxsdkgwbt5xswlnxb.png",
  },
  {
    title: "Furniture",
    description:
      "We design your residential, commercial, or industrial furniture.",
    image:
      "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718836/akkawi-website/enddbzxrf0ypyxskewej.jpg",
  },
];

export const FALLBACK_PROCESS_STEPS = [
  { step: "Step 1", text: "We will assign a virtual meeting to discuss your project." },
  { step: "Step 2", text: "We will provide you with a quotation that suits your budget." },
  { step: "Step 3", text: "We will send you the design draft." },
  {
    step: "Step 4",
    text: "We will issue the final design and provide you with all necessary documents.",
  },
];

export const FALLBACK_CONTRACTING = [
  {
    title: "Construction Management & Supervision",
    description:
      "We supervise and coordinate with all contractors in terms of time, budget, quality and safety to ensure that the construction proceeds smoothly and conforms to plans and specifications.",
  },
  {
    title: "Execution",
    description:
      "Our specialized teams will impress you with professionalism, quality control, and on-time handing over. Projects will be completed to our customers standards and in adherence to all safety and technical requirements.",
  },
  {
    title: "Renovation",
    description:
      "AKKAWI can upgrade and remodel existing structures and spaces to improve performance and aesthetics.",
  },
];

export const FALLBACK_PROJECT_LABELS = [
  "T.S Villa",
  "T.S Villa",
  "BI Residence",
  "Anamel Shop",
  "Outdoor Landscape",
  "W.H Residence",
  "I.H Residence",
  "A&V Residence",
  "I's Residence",
  "MS Residence",
  "JS Residence",
  "OD Residence",
  "YJ' Living Room",
  "Ratio Coffee Shop",
  "J's Kitchen",
  "QS Shop",
  "Q's Residence",
  "Clinic",
  "Provida Headquarters",
  "955 Coffee & Lounge",
  "WA Residence",
  "American Mattress",
  "BR Office",
  "BZ Residence",
  "AKKAWI Onsite",
];

export const FALLBACK_LOCATIONS = [
  "Beirut, Lebanon",
];

export const FALLBACK_BRAND_PARTNERS = [
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175956/akkawi-website/brand-partners/brand-partner-1.png", alt: "Partner brand 1" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175958/akkawi-website/brand-partners/brand-partner-2.png", alt: "Partner brand 2" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175961/akkawi-website/brand-partners/brand-partner-3.png", alt: "Partner brand 3" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175963/akkawi-website/brand-partners/brand-partner-4.png", alt: "Partner brand 4" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175967/akkawi-website/brand-partners/brand-partner-5.png", alt: "Partner brand 5" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175970/akkawi-website/brand-partners/brand-partner-6.png", alt: "Partner brand 6" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175973/akkawi-website/brand-partners/brand-partner-7.png", alt: "Partner brand 7" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175976/akkawi-website/brand-partners/brand-partner-8.png", alt: "Partner brand 8" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175980/akkawi-website/brand-partners/brand-partner-9.png", alt: "Partner brand 9" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175983/akkawi-website/brand-partners/brand-partner-10.png", alt: "Partner brand 10" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175986/akkawi-website/brand-partners/brand-partner-12.png", alt: "Partner brand 12" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175989/akkawi-website/brand-partners/brand-partner-13.png", alt: "Partner brand 13" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175992/akkawi-website/brand-partners/brand-partner-14.png", alt: "Partner brand 14" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175994/akkawi-website/brand-partners/brand-partner-15.png", alt: "Partner brand 15" },
  { src: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175997/akkawi-website/brand-partners/brand-partner-16.png", alt: "Partner brand 16" },
];

export { CONTACT, SOCIALS, PROJECTS_CTA_BG, extracted };
