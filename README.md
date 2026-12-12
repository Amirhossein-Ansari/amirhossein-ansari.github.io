# Amir Hossein Ansari — Academic Homepage

Source of **https://amirhossein-ansari.github.io/** — built with React, Vite and Tailwind CSS, and deployed automatically to GitHub Pages.

## Updating the content

All text on the site lives in **`src/data/content.js`** — profile, biography, research interests, news, publications, education, experience, teaching, service, honors and skills. The page title, meta tags and search-engine structured data are generated from the same file (`src/seo.js`), so nothing has to be updated twice. Edit that file, then commit and push to `main`; the GitHub Actions workflow rebuilds and redeploys the site in about a minute.

- **New paper:** add an entry at the top of `publications` (`type` is `"journal"` or `"conference"`; `tag` is the short badge such as `"TPDS"`; add `doi`, `volume`, `number`, `pages` and `authorsFull` so the IEEE and BibTeX citations are complete).
- **News:** add an item at the top of `news`; only the newest three are shown (`NEWS_VISIBLE`). `pub` + `label` link the item to a paper.
- **CV:** replace `public/Academic_CV_AmirHossein_Ansari.pdf` (keep the same file name).
- **Photo:** replace `public/portrait.jpg` and `public/portrait.webp` (square images, about 640 × 640 px).
- **Last updated:** change `lastUpdated` in `profile`, and `lastmod` in `public/sitemap.xml`.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint
```

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main`: install → lint → build → pre-render the page to static HTML (`scripts/prerender.mjs`, which also fails the build if the CV, photo or any other local file referenced by the page is missing) → publish `dist/`. In the repository, **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Project structure

```
index.html                  page shell, SEO / social meta tags, structured data
public/                     CV, portrait, favicon, social preview image, robots.txt, sitemap.xml
src/data/content.js         ← all site content
src/seo.js                  builds <head> meta tags + JSON-LD from content.js
src/citation.js             IEEE / BibTeX citation formatters
src/App.jsx                 page layout and sections
src/components/             section, publication list and icon components
src/hooks.js                theme, scroll-spy and clipboard helpers
src/entry-server.jsx        server render used for pre-rendering
scripts/prerender.mjs       writes static HTML into dist/ and checks local assets
src/index.css               colour tokens (light / dark), typography, base styles
```

Fonts (Source Serif 4 and Inter) are bundled with the site, so no external font service is needed.
