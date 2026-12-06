import { existsSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnvFile(relativePath) {
  const path = join(__dirname, relativePath);
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile("../.env");
loadEnvFile("../.env.local");

const prisma = new PrismaClient();

const galleryJson = JSON.parse(
  readFileSync(
    join(__dirname, "../src/lib/extracted-gallery-images.json"),
    "utf8"
  )
);

const PROJECT_LABELS = [
  "T.S Villa", "T.S Villa", "BI Residence", "Anamel Shop", "Outdoor Landscape",
  "W.H Residence", "I.H Residence", "A&V Residence", "I's Residence", "MS Residence",
  "JS Residence", "OD Residence", "YJ' Living Room", "Ratio Coffee Shop", "J's Kitchen",
  "QS Shop", "Q's Residence", "Clinic", "Provida Headquarters", "955 Coffee & Lounge",
  "WA Residence", "American Mattress", "BR Office", "BZ Residence", "AKKAWI Onsite",
];

async function clearAkkawiModels() {
  await prisma.galleryImage.deleteMany();
  await prisma.galleryCategory.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.whyChooseFeature.deleteMany();
  await prisma.designService.deleteMany();
  await prisma.processStep.deleteMany();
  await prisma.contractingService.deleteMany();
  await prisma.career.deleteMany();
  await prisma.brandPartner.deleteMany();
  await prisma.siteContent.deleteMany();
}

async function seedWhyChoose() {
  const items = [
    { title: "Experienced Design Team", desc: "With you at all times.", order: 0 },
    { title: "Close Attention to Details", desc: "And a touch of luxury.", order: 1 },
    { title: "Creative Designs", desc: "Reflecting your needs.", order: 2 },
    { title: "High Quality of Work", desc: "Will always be our habit.", order: 3 },
  ];
  for (const item of items) {
    await prisma.whyChooseFeature.create({ data: item });
  }
}

async function seedTestimonials() {
  const items = [
    { quote: "There is no doubt that AKKAWI is one of the most professional companies in the region.", author: "DR. MOHAMAD HOURI", order: 0 },
    { quote: "Thank you for your amazing design! We realized that our project was smooth with all of AKKAWI's supervision and guidance.", author: "LAMA NASSAR", order: 1 },
    { quote: "I recently worked with AKKAWI to design my office in Kuwait. The design, material selection, and rendering were outstanding.", author: "AHMAD SABBAH", order: 2 },
    { quote: "The Service at AKKAWI is Exceptional. The staff has a wonderful eye for details, and was able to transform my vague ideas into tangible realities.", author: "NADER STOUHI", order: 3 },
  ];
  for (const item of items) {
    await prisma.testimonial.create({ data: item });
  }
}

async function seedGalleryCategories() {
  const residential = [
    { label: "LIVING ROOMS", slug: "living-rooms", href: "/living-rooms", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718836/akkawi-website/enddbzxrf0ypyxskewej.jpg", desc: "We help you create your luxurious home; a home that is bound to impress.", cta: "View more", type: "residential", order: 0 },
    { label: "BEDROOMS", slug: "bedrooms", href: "/bedrooms", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718826/akkawi-website/v229zhywfvwp1our21vy.jpg", desc: "Your comfort is our prime responsibility, all the while efficiently managing your space!", cta: "Learn more", type: "residential", order: 1 },
    { label: "BATHROOMS", slug: "bathrooms", href: "/bathrooms", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718871/akkawi-website/ksbgxsdkgwbt5xswlnxb.png", desc: "Prestigious designs for all spaces.", cta: "Check it out", type: "residential", order: 2 },
    { label: "KITCHENS", slug: "kitchens", href: "/kitchens", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718851/akkawi-website/zixfs7qpl6assrudi0t2.png", desc: "Kitchens are made for bringing families together.", cta: "View more", type: "residential", order: 3 },
  ];
  const commercial = [
    { label: "RESTAURANTS", slug: "restaurants", href: "/restaurants", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718857/akkawi-website/eec3t3veenoh7y9r4dme.jpg", desc: "Creative designs for all dining concepts!", cta: "Learn more", type: "commercial", order: 0 },
    { label: "OFFICES", slug: "offices", href: "/offices", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/jfvlcr2vs0ab8nkn0e53.jpg", desc: "Cubicles, open space or low partitions. We cover designs for all!", cta: "View more", type: "commercial", order: 1 },
    { label: "RETAIL", slug: "retail", href: "/retail", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718862/akkawi-website/drtw52cfwzvyua3ceg6t.jpg", desc: "In-store concepts that attract your attention!", cta: "Check it out", type: "commercial", order: 2 },
  ];
  const designs = [
    { label: "Living Rooms", slug: "living-rooms", href: "/living-rooms", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718836/akkawi-website/enddbzxrf0ypyxskewej.jpg", desc: "", cta: "SEE MORE", type: "residential", order: 10 },
    { label: "Bedrooms", slug: "bedrooms", href: "/bedrooms", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718826/akkawi-website/v229zhywfvwp1our21vy.jpg", desc: "", cta: "EXPLORE", type: "residential", order: 11 },
    { label: "Kitchens", slug: "kitchens", href: "/kitchens", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718851/akkawi-website/zixfs7qpl6assrudi0t2.png", desc: "", cta: "VIEW MORE", type: "residential", order: 12 },
    { label: "Bathrooms", slug: "bathrooms", href: "/bathrooms", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718871/akkawi-website/ksbgxsdkgwbt5xswlnxb.png", desc: "", cta: "VIEW MORE", type: "residential", order: 13 },
    { label: "Restaurants", slug: "restaurants", href: "/restaurants", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718857/akkawi-website/eec3t3veenoh7y9r4dme.jpg", desc: "", cta: "BROWSE", type: "commercial", order: 14 },
    { label: "Offices", slug: "offices", href: "/offices", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/jfvlcr2vs0ab8nkn0e53.jpg", desc: "", cta: "FIND OUT MORE", type: "commercial", order: 15 },
    { label: "Retail", slug: "retail", href: "/retail", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718862/akkawi-website/drtw52cfwzvyua3ceg6t.jpg", desc: "", cta: "CHECK IT OUT", type: "commercial", order: 16 },
  ];
  for (const c of [...residential, ...commercial, ...designs]) {
    await prisma.galleryCategory.create({ data: c });
  }
}

async function seedGalleryImages() {
  for (const [slug, urls] of Object.entries(galleryJson)) {
    if (!Array.isArray(urls)) continue;
    for (let i = 0; i < urls.length; i++) {
      const label =
        slug === "projects" && PROJECT_LABELS[i] ? PROJECT_LABELS[i] : "";
      await prisma.galleryImage.create({
        data: { slug, url: urls[i], label, order: i },
      });
    }
  }
}

async function seedDesignServices() {
  const items = [
    { title: "Architecture", description: "We plan and design architectural spaces, villas, and buildings.", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/ae2eaojtjijmxlvuzj1d.jpg", order: 0 },
    { title: "Interior Design", description: "We listen, we create, you enjoy!", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/qvxjd3iwwm6ixpjvguf7.jpg", order: 1 },
    { title: "Material Selection & Detailing", description: "We guide our clients and provide them with the best chosen material properties and themes.", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718870/akkawi-website/wiaehzorjadfnyicxmov.jpg", order: 2 },
    { title: "High Quality 3D Rendering", description: "We issue 2D and 3D computer generated photorealistic images to help our clients visualize their final output.", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718857/akkawi-website/eec3t3veenoh7y9r4dme.jpg", order: 3 },
    { title: "Lighting", description: "We study the full natural light effect and artificial lighting needs to achieve functionality and aesthetics.", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718871/akkawi-website/ksbgxsdkgwbt5xswlnxb.png", order: 4 },
    { title: "Furniture", description: "We design your residential, commercial, or industrial furniture.", image: "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1779718836/akkawi-website/enddbzxrf0ypyxskewej.jpg", order: 5 },
  ];
  for (const item of items) {
    await prisma.designService.create({ data: item });
  }
}

async function seedProcessSteps() {
  const items = [
    { step: "Step 1", text: "We will assign a virtual meeting to discuss your project.", order: 0 },
    { step: "Step 2", text: "We will provide you with a quotation that suits your budget.", order: 1 },
    { step: "Step 3", text: "We will send you the design draft.", order: 2 },
    { step: "Step 4", text: "We will issue the final design and provide you with all necessary documents.", order: 3 },
  ];
  for (const item of items) {
    await prisma.processStep.create({ data: item });
  }
}

async function seedContracting() {
  const items = [
    { title: "Construction Management & Supervision", description: "We supervise and coordinate with all contractors in terms of time, budget, quality and safety to ensure that the construction proceeds smoothly and conforms to plans and specifications.", order: 0 },
    { title: "Execution", description: "Our specialized teams will impress you with professionalism, quality control, and on-time handing over. Projects will be completed to our customers standards and in adherence to all safety and technical requirements.", order: 1 },
    { title: "Renovation", description: "AKKAWI can upgrade and remodel existing structures and spaces to improve performance and aesthetics.", order: 2 },
  ];
  for (const item of items) {
    await prisma.contractingService.create({ data: item });
  }
}

async function seedCareer() {
  const content = `Job Description:

• Bachelor's degree in interior architecture with 10 years of experience.
• Experience in researching, selecting, and specifying materials and finishes.
• Demonstrate fluency with basic residential and small-scale commercial building materials, details, and construction techniques.
• Competent in drafting, issuing design drawings, 3D renders and visualization.
• Proficient software skills including AutoCAD, SketchUp, 3ds Max, Lumion, V-Ray, and Photoshop.
• Detail oriented, organized, highly creative, deadline driven, and fast paced team player.
• Excellent interpersonal and communication skills.
• Preferably to have a laptop and a car.

Duties & Responsibilities:

• Responsible for producing design and shop drawings including all details for architectural interior projects.
• Maintain/organize project files, schedules, and specifications.
• Site visits and assisting in construction supervision.
• Proficient time management to facilitate working on multiple projects simultaneously.
• Good knowledge in furniture design and modeling.
• Meets with clients to program the project requirements.
• Create design concepts and digital presentations with finish selections, mood boards, furnishings, and fixtures.
• Shortlisted candidates will be called for an interview.

• Available to relocate to Lebanon`;
  await prisma.career.create({
    data: { jobTitle: "INTERIOR ARCHITECTURAL DESIGNER", content, active: true },
  });
}

async function seedBrandPartners() {
  const logos = [
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175956/akkawi-website/brand-partners/brand-partner-1.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175958/akkawi-website/brand-partners/brand-partner-2.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175961/akkawi-website/brand-partners/brand-partner-3.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175963/akkawi-website/brand-partners/brand-partner-4.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175967/akkawi-website/brand-partners/brand-partner-5.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175970/akkawi-website/brand-partners/brand-partner-6.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175973/akkawi-website/brand-partners/brand-partner-7.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175976/akkawi-website/brand-partners/brand-partner-8.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175980/akkawi-website/brand-partners/brand-partner-9.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175983/akkawi-website/brand-partners/brand-partner-10.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175986/akkawi-website/brand-partners/brand-partner-12.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175989/akkawi-website/brand-partners/brand-partner-13.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175992/akkawi-website/brand-partners/brand-partner-14.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175994/akkawi-website/brand-partners/brand-partner-15.png",
    "https://res.cloudinary.com/dp0wyn4dg/image/upload/v1780175997/akkawi-website/brand-partners/brand-partner-16.png",
  ];
  for (let i = 0; i < logos.length; i++) {
    await prisma.brandPartner.create({
      data: {
        name: "",
        image: logos[i],
        order: i,
      },
    });
  }
}

async function seedSiteContent() {
  const { CMS_DEFAULTS } = await import("./cms-defaults.mjs");
  for (const [key, value] of Object.entries(CMS_DEFAULTS)) {
    await prisma.siteContent.create({ data: { key, value } });
  }
}

async function main() {
  console.log("Seeding AKKAWI website content...");
  await clearAkkawiModels();
  await seedWhyChoose();
  await seedTestimonials();
  await seedGalleryCategories();
  await seedGalleryImages();
  await seedDesignServices();
  await seedProcessSteps();
  await seedContracting();
  await seedCareer();
  await seedBrandPartners();
  await seedSiteContent();
  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
