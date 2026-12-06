// Checks the production build for broken internal links and sitemap drift.
// Run after `npm run build`:  node scripts/check-links.mjs
//
// 1. Every internal href in the prerendered HTML must point at an existing
//    route or public file — and not at a URL that only exists as a redirect.
// 2. The sitemap must list exactly the indexable routes.
import fs from "node:fs";
import path from "node:path";

const APP = ".next/server/app";
const ORIGIN = "https://mirdita.ch";

if (!fs.existsSync(APP)) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(1);
}

/** route -> html */
const pages = new Map();
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".html")) {
      const rel = path.relative(APP, file).replace(/\.html$/, "");
      if (rel.startsWith("_")) continue; // _not-found etc.
      pages.set(rel === "index" ? "/" : `/${rel}`, fs.readFileSync(file, "utf8"));
    }
  }
})(APP);

const publicFiles = new Set();
(function walk(dir, prefix) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) walk(path.join(dir, entry.name), `${prefix}/${entry.name}`);
    else publicFiles.add(`${prefix}/${entry.name}`);
  }
})("public", "");

const redirects = JSON.parse(fs.readFileSync(".next/routes-manifest.json", "utf8"))
  .redirects.filter((r) => !r.internal)
  .map((r) => new RegExp(r.regex));

const errors = [];

for (const [route, html] of pages) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = raw.replace(/&amp;/g, "&");
    if (href.startsWith("#")) {
      if (href.length > 1 && !ids.has(href.slice(1)))
        errors.push(`${route}: missing anchor ${href}`);
      continue;
    }
    if (!href.startsWith("/") || href.startsWith("//")) continue; // external, tel:, mailto:
    const [pathname, hash] = href.split("?")[0].split("#");
    const target = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    if (redirects.some((re) => re.test(target))) {
      errors.push(`${route}: link to redirected URL ${href}`);
    } else if (!pages.has(target) && !publicFiles.has(target)) {
      errors.push(`${route}: broken link ${href}`);
    } else if (hash && pages.has(target)) {
      const targetHtml = pages.get(target);
      if (!targetHtml.includes(`id="${hash}"`)) errors.push(`${route}: missing anchor ${href}`);
    }
  }
}

const sitemap = fs.readFileSync(path.join(APP, "sitemap.xml.body"), "utf8");
const listed = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "") || "/"),
);
for (const url of listed) if (!pages.has(url)) errors.push(`sitemap: ${url} is not a route`);
for (const route of pages.keys())
  if (!listed.has(route)) errors.push(`sitemap: route ${route} is missing`);

if (errors.length) {
  console.error(`${errors.length} problem(s):\n` + [...new Set(errors)].join("\n"));
  process.exit(1);
}
console.log(`OK — ${pages.size} pages, ${listed.size} sitemap URLs, no broken internal links.`);
