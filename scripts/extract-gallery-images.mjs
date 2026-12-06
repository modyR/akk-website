import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const crawlDir = path.join(root, ".firecrawl");

const pages = {
  bedrooms: "page-bedrooms.html",
  "living-rooms": "page-living-rooms.html",
  bathrooms: "page-bathrooms.html",
  kitchens: "page-kitchens.html",
  restaurants: "page-restaurants.html",
  offices: "page-offices.html",
  retail: "page-retail.html",
  projects: "page-projects.html",
};

const out = {};
for (const [slug, file] of Object.entries(pages)) {
  const fp = path.join(crawlDir, file);
  if (!fs.existsSync(fp)) {
    console.warn("missing", fp);
    out[slug] = [];
    continue;
  }
  const html = fs.readFileSync(fp, "utf8");
  const set = new Set();
  const re = /data-src="(https:\/\/[^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    const u = m[1];
    if (/\.(jpg|jpeg|png|webp)(\?|$)/i.test(u) && !u.includes("google.com"))
      set.add(u);
  }
  out[slug] = [...set];
}

const libDir = path.join(root, "src", "lib");
fs.mkdirSync(libDir, { recursive: true });
fs.writeFileSync(
  path.join(libDir, "extracted-gallery-images.json"),
  JSON.stringify(out, null, 2)
);
console.log(Object.entries(out).map(([k, v]) => `${k}:${v.length}`).join(", "));
