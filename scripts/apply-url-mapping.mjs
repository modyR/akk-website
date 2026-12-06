/**
 * Apply the Cloudinary URL mapping to all source files that contain old URLs.
 * Also regenerates extracted-gallery-images.json with new Cloudinary URLs.
 *
 * Usage:  node scripts/apply-url-mapping.mjs
 */

import { readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

const mapping = JSON.parse(readFileSync(join(__dirname, "url-mapping.json"), "utf8"));

const FILES_TO_PATCH = [
  "prisma/cms-defaults.mjs",
  "prisma/seed.mjs",
  "src/lib/cms-defaults.ts",
  "src/lib/cms-fallbacks.ts",
  "src/lib/page-hero-images.ts",
  "src/components/site/site-nav.ts",
];

let totalReplacements = 0;

for (const relPath of FILES_TO_PATCH) {
  const absPath = join(ROOT, relPath);
  let content = readFileSync(absPath, "utf8");
  let count = 0;

  for (const [oldUrl, newUrl] of Object.entries(mapping)) {
    if (content.includes(oldUrl)) {
      content = content.replaceAll(oldUrl, newUrl);
      count++;
    }
  }

  if (count > 0) {
    writeFileSync(absPath, content);
    console.log(`${relPath}: ${count} URL(s) replaced`);
    totalReplacements += count;
  } else {
    console.log(`${relPath}: no changes`);
  }
}

// Regenerate extracted-gallery-images.json with new URLs
const galleryPath = join(ROOT, "src/lib/extracted-gallery-images.json");
const gallery = JSON.parse(readFileSync(galleryPath, "utf8"));
let galleryCount = 0;

for (const slug of Object.keys(gallery)) {
  gallery[slug] = gallery[slug].map((url) => {
    if (mapping[url]) {
      galleryCount++;
      return mapping[url];
    }
    return url;
  });
}

writeFileSync(galleryPath, JSON.stringify(gallery, null, 2) + "\n");
console.log(`extracted-gallery-images.json: ${galleryCount} URL(s) replaced`);
totalReplacements += galleryCount;

console.log(`\nTotal replacements: ${totalReplacements}`);
