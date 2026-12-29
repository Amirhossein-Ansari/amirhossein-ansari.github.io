/* Pre-renders the React app into dist/index.html so the full page content is
   present in the static HTML (search engines, scholarly crawlers, no-JS
   visitors), then checks that every local file the page links to exists. */
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { publications, site } from "../src/data/content.js";
import { bibtex, ieee } from "../src/citation.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const { render } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const appHtml = render();

const indexPath = join(dist, "index.html");
const template = readFileSync(indexPath, "utf8");
if (!template.includes("<!--app-html-->")) {
  console.error("prerender: placeholder <!--app-html--> not found in dist/index.html");
  process.exit(1);
}
const html = template.replace("<!--app-html-->", () => appHtml);
writeFileSync(indexPath, html);
rmSync(ssrDir, { recursive: true, force: true });

// Validate local links and assets (href/src/srcset that start with "/").
const refs = new Set();
for (const m of html.matchAll(/\s(?:href|src|srcset)="(\/[^"#?\s]*)/gi)) refs.add(m[1]);
const missing = [...refs].filter((p) => p !== "/" && !existsSync(join(dist, decodeURIComponent(p))));
if (missing.length) {
  console.error("prerender: missing local files referenced by the page:\n  " + missing.join("\n  "));
  process.exit(1);
}
// Keep direct links and citations usable after content edits.
const ids = new Set();
for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
  if (ids.has(id)) throw new Error(`Duplicate id: ${id}`);
  ids.add(id);
}
for (const [, hash] of html.matchAll(/\shref="#([^"]+)"/g)) {
  if (!ids.has(hash)) throw new Error(`Missing anchor: #${hash}`);
}

const dois = new Set();
const keys = new Set();
for (const paper of publications) {
  const { id, doi } = paper;
  if (!ids.has(`pub-${id}`)) throw new Error(`Missing publication: ${id}`);
  if (!doi || dois.has(doi.toLowerCase())) throw new Error(`Missing or duplicate DOI for ${id}`);
  dois.add(doi.toLowerCase());
  const entry = bibtex(paper);
  const key = entry.split(",", 1)[0].split("{")[1];
  if (!key || keys.has(key) || !entry.includes(doi) || !ieee(paper).includes(doi)) {
    throw new Error(`Check citation for ${id}`);
  }
  keys.add(key);
}

writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.url}</loc>
    <lastmod>${site.lastUpdatedISO}</lastmod>
  </url>
</urlset>
`);
console.log(`prerender: checked ${refs.size} assets, ${ids.size} IDs and ${dois.size} publications`);
