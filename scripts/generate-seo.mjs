import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const supplied = process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL;
if (!supplied) {
  console.error("Provide the public URL: npm run seo -- https://your-domain.example");
  process.exit(1);
}

let site;
try {
  site = new URL(supplied);
} catch {
  console.error("The site URL must be a valid absolute URL.");
  process.exit(1);
}
if (site.protocol !== "https:" && !(site.protocol === "http:" && ["localhost", "127.0.0.1"].includes(site.hostname))) {
  console.error("Use an HTTPS public URL (HTTP is allowed only for localhost). ");
  process.exit(1);
}
site.pathname = `${site.pathname.replace(/\/+$/, "")}/`;
site.search = "";
site.hash = "";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(projectRoot, "public");
await mkdir(publicDir, { recursive: true });
const origin = site.toString();
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${origin}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}sitemap.xml\n`;
await Promise.all([
  writeFile(path.join(publicDir, "sitemap.xml"), sitemap, "utf8"),
  writeFile(path.join(publicDir, "robots.txt"), robots, "utf8"),
]);
console.log(`Generated sitemap.xml and robots.txt for ${origin}`);
