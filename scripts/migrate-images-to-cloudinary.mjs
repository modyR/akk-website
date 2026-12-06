/**
 * One-time migration: upload all external images to Cloudinary and write a
 * URL mapping file so seed data / defaults can be updated.
 *
 * Usage:  node scripts/migrate-images-to-cloudinary.mjs
 *
 * Requires env vars (reads from dashk/.env.local automatically):
 *   CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { v2 as cloudinary } from "cloudinary";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

// --------------- load env from dashk/.env.local ---------------
function loadEnv(filePath) {
  if (!existsSync(filePath)) return;
  for (const line of readFileSync(filePath, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    let val = t.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'")))
      val = val.slice(1, -1);
    if (!process.env[key]) process.env[key] = val;
  }
}
loadEnv(join(ROOT, "dashk/.env.local"));
loadEnv(join(ROOT, "dashk/.env"));

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --------------- collect every unique image URL ---------------
const galleryJson = JSON.parse(
  readFileSync(join(ROOT, "src/lib/extracted-gallery-images.json"), "utf8")
);

const extraUrls = [
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/living+and+salon-final-1920w.jpg",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=2400&auto=format&fit=crop",
  "https://dp-cdn.multiscreensite.com/d_gallery/firstImages/a_City_skyline_1600_754_d.jpg",
  "https://dp-cdn.multiscreensite.com/e_gallery/Blurred-Lines_1003_669_d.jpg",
  "https://dp-cdn.multiscreensite.com/d_gallery/firstImages/a_fashion_magazine_tablet_1600_1067_d.jpg",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/3d-rendering-business-meeting-working-room-office-building-1920w.jpg",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/living+%285%29-1920w.jpg",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/1-e5720c30-1920w.jpg",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/shutterstock_1659463054-ac81934c-823cc65e-1920w.jpg",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/kitchen-1920w.png",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/RENDER+9-1920w.jpg",
  "https://lirp.cdn-website.com/337d24fb/dms3rep/multi/opt/1-4bc84d30-1920w.jpg",
];

const allUrls = new Set();
for (const urls of Object.values(galleryJson)) {
  for (const u of urls) allUrls.add(u);
}
for (const u of extraUrls) allUrls.add(u);

console.log(`Total unique URLs to migrate: ${allUrls.size}`);

// --------------- upload with concurrency control ---------------
const CONCURRENCY = 5;
const MAPPING_PATH = join(__dirname, "url-mapping.json");

let existing = {};
if (existsSync(MAPPING_PATH)) {
  existing = JSON.parse(readFileSync(MAPPING_PATH, "utf8"));
  console.log(`Resuming — ${Object.keys(existing).length} already uploaded.`);
}

const mapping = { ...existing };
const queue = [...allUrls].filter((u) => !mapping[u]);
console.log(`Remaining to upload: ${queue.length}`);

let done = 0;
const total = queue.length;

async function uploadOne(url) {
  try {
    const result = await cloudinary.uploader.upload(url, {
      folder: "akkawi-website",
      resource_type: "auto",
    });
    mapping[url] = result.secure_url;
    done++;
    if (done % 10 === 0 || done === total) {
      console.log(`  [${done}/${total}] uploaded`);
      writeFileSync(MAPPING_PATH, JSON.stringify(mapping, null, 2));
    }
  } catch (err) {
    console.error(`FAILED: ${url}\n  ${err.message}`);
    done++;
  }
}

async function run() {
  for (let i = 0; i < queue.length; i += CONCURRENCY) {
    const batch = queue.slice(i, i + CONCURRENCY);
    await Promise.all(batch.map(uploadOne));
  }
  writeFileSync(MAPPING_PATH, JSON.stringify(mapping, null, 2));
  console.log(`\nDone. Mapping written to ${MAPPING_PATH}`);
  console.log(`Mapped: ${Object.keys(mapping).length}  |  Total unique: ${allUrls.size}`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
