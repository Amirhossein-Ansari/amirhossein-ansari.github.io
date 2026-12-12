/* Pre-renders the React app into dist/index.html so the full page content is
   present in the static HTML (search engines, scholarly crawlers, no-JS
   visitors), then checks that every local file the page links to exists. */
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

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
const html = template.replace("<!--app-html-->", appHtml);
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
console.log(`prerender: ok (${(appHtml.length / 1024).toFixed(1)} kB of HTML, ${refs.size} local references checked)`);
