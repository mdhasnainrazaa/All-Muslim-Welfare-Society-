import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { articles } from "../src/data/articles.js";
import { campaigns } from "../src/data/campaigns.js";
import { programmes } from "../src/data/programmes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(FRONTEND_DIR, "dist");
const SSR_DIR = path.join(FRONTEND_DIR, "dist-ssr");

const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
const serverEntryUrl = pathToFileURL(path.join(SSR_DIR, "entry-server.js")).href;
const { render } = await import(serverEntryUrl);

const staticRoutes = [
  "/",
  "/about",
  "/team",
  "/programmes",
  "/campaigns",
  "/news",
  "/gallery",
  "/get-involved",
  "/donate",
  "/transparency",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/refund-policy"
];

const dynamicRoutes = [
  ...programmes.map((p) => `/programmes/${p.slug}`),
  ...campaigns.map((c) => `/campaigns/${c.slug}`),
  ...articles.filter((a) => a.published !== false).map((a) => `/news/${a.slug}`)
];

const routesToPrerender = [...staticRoutes, ...dynamicRoutes, "/404"];

for (const routePath of routesToPrerender) {
  const { appHtml, headTags } = render(routePath);
  const finalHtml = template
    .replace("<!--SEO_HEAD_PLACEHOLDER-->", headTags)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  let outPath;
  if (routePath === "/") {
    outPath = path.join(DIST_DIR, "index.html");
  } else if (routePath === "/404") {
    outPath = path.join(DIST_DIR, "404.html");
  } else {
    const clean = routePath.replace(/^\/+/, "");
    outPath = path.join(DIST_DIR, clean, "index.html");
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, finalHtml, "utf8");
  console.log(`Prerendered ${routePath} -> ${path.relative(FRONTEND_DIR, outPath)}`);
}

// Clean up temporary SSR build output
fs.rmSync(SSR_DIR, { recursive: true, force: true });
console.log(`Prerendered ${routesToPrerender.length} routes successfully.`);
