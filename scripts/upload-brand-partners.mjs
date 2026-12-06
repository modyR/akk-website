/**
 * Upload public/c*.png brand logos to Cloudinary and upsert BrandPartner rows.
 *
 * Usage: node scripts/upload-brand-partners.mjs
 */

import { existsSync, readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { v2 as cloudinary } from "cloudinary";
import { PrismaClient } from "@prisma/client";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PUBLIC = join(ROOT, "public");

function loadEnv(filePath) {
  if (!existsSync(filePath)) return;
  for (const line of readFileSync(filePath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    let val = t.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv(join(ROOT, ".env"));
loadEnv(join(ROOT, ".env.local"));
loadEnv(join(ROOT, "dashk/.env.local"));

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const prisma = new PrismaClient();

async function uploadLogo(index) {
  const filename = `c${index}.png`;
  const filePath = join(PUBLIC, filename);
  if (!existsSync(filePath)) {
    console.warn(`  skip ${filename} — file not found`);
    return null;
  }

  const result = await cloudinary.uploader.upload(filePath, {
    folder: "akkawi-website/brand-partners",
    public_id: `brand-partner-${index}`,
    overwrite: true,
    resource_type: "image",
  });

  console.log(`  uploaded ${filename} -> ${result.secure_url}`);
  return result.secure_url;
}

async function main() {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Missing Cloudinary credentials in dashk/.env.local");
  }
  if (!process.env.DATABASE_URL) {
    throw new Error("Missing DATABASE_URL in .env.local");
  }

  console.log("Uploading brand partner logos to Cloudinary...\n");

  const uploaded = [];
  for (let i = 1; i <= 16; i++) {
    const url = await uploadLogo(i);
    if (url) uploaded.push({ order: i - 1, image: url });
  }

  if (!uploaded.length) {
    throw new Error("No logo files found in public/");
  }

  console.log(`\nUpserting ${uploaded.length} brand partners in MongoDB...`);

  const existing = await prisma.brandPartner.findMany({
    orderBy: { order: "asc" },
  });

  if (existing.length) {
    for (const item of uploaded) {
      const row = existing.find((r) => r.order === item.order);
      if (row) {
        await prisma.brandPartner.update({
          where: { id: row.id },
          data: { image: item.image },
        });
      } else {
        await prisma.brandPartner.create({
          data: { name: "", image: item.image, order: item.order },
        });
      }
    }
  } else {
    for (const item of uploaded) {
      await prisma.brandPartner.create({
        data: { name: "", image: item.image, order: item.order },
      });
    }
  }

  console.log("Done.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
