import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { articles } from "../src/data/articles.js";
import { campaigns } from "../src/data/campaigns.js";
import { programmes } from "../src/data/programmes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(FRONTEND_DIR, "dist");

const SITE_URL = "https://allmuslimwelfare.com";
const TODAY = new Date().toISOString().split("T")[0];

const staticRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly", lastmod: TODAY },
  { path: "/about", priority: "0.9", changefreq: "monthly", lastmod: TODAY },
  { path: "/team", priority: "0.7", changefreq: "monthly", lastmod: TODAY },
  { path: "/programmes", priority: "0.9", changefreq: "monthly", lastmod: TODAY },
  { path: "/campaigns", priority: "0.8", changefreq: "monthly", lastmod: TODAY },
  { path: "/news", priority: "0.8", changefreq: "weekly", lastmod: TODAY },
  { path: "/gallery", priority: "0.6", changefreq: "monthly", lastmod: TODAY },
  { path: "/get-involved", priority: "0.8", changefreq: "monthly", lastmod: TODAY },
  { path: "/donate", priority: "0.8", changefreq: "monthly", lastmod: TODAY },
  { path: "/transparency", priority: "0.8", changefreq: "monthly", lastmod: TODAY },
  { path: "/contact", priority: "0.7", changefreq: "monthly", lastmod: TODAY },
  { path: "/privacy-policy", priority: "0.3", changefreq: "yearly", lastmod: TODAY },
  { path: "/terms", priority: "0.3", changefreq: "yearly", lastmod: TODAY },
  { path: "/refund-policy", priority: "0.3", changefreq: "yearly", lastmod: TODAY }
];

const programmeRoutes = programmes.map((p) => ({
  path: `/programmes/${p.slug}`,
  priority: "0.8",
  changefreq: "monthly",
  lastmod: TODAY
}));

const campaignRoutes = campaigns.map((c) => ({
  path: `/campaigns/${c.slug}`,
  priority: "0.8",
  changefreq: "monthly",
  lastmod: TODAY
}));

const articleRoutes = articles
  .filter((a) => a.published !== false)
  .map((a) => ({
    path: `/news/${a.slug}`,
    priority: "0.7",
    changefreq: "yearly",
    lastmod: a.publishedDate || TODAY
  }));

const allRoutes = [...staticRoutes, ...programmeRoutes, ...campaignRoutes, ...articleRoutes];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const targetDir = fs.existsSync(DIST_DIR) ? DIST_DIR : path.join(FRONTEND_DIR, "public");
fs.writeFileSync(path.join(targetDir, "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap.xml with ${allRoutes.length} URLs at ${path.join(targetDir, "sitemap.xml")}`);
