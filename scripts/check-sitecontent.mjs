import { readFileSync, existsSync } from "fs";
import { join } from "path";

function loadEnv(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if (
      (v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))
    ) {
      v = v.slice(1, -1);
    }
    if (!process.env[k]) process.env[k] = v;
  }
}

loadEnv(join(process.cwd(), ".env"));
loadEnv(join(process.cwd(), ".env.local"));

const { PrismaClient } = await import("@prisma/client");
const prisma = new PrismaClient();

const rows = await prisma.siteContent.findMany({
  where: { key: { in: ["footer.locations", "contact.phones"] } },
});
console.log(rows);

await prisma.$disconnect();

