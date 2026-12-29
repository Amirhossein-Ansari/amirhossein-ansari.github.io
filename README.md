# Amir Hossein Ansari — Academic Homepage

Source of **https://amirhossein-ansari.github.io/** — built with React, Vite and Tailwind CSS, and deployed automatically to GitHub Pages.

## Updating the content

Edit **`src/data/content.js`** to update the profile, biography, research, publications and academic record. The build uses this data for page metadata, structured data and the sitemap.

- Add papers to `publications` in reverse publication order. Use a unique, stable `id`, a DOI and a `type` of `journal` or `conference`. Include `authorsFull` in publication order for BibTeX.
- Keep the CV at `public/Academic_CV_AmirHossein_Ansari.pdf`.
- Replace both `public/portrait.jpg` and `public/portrait.webp` with square images, ideally 640 × 640 px.
- Change `site.lastUpdatedISO` using YYYY-MM-DD when you update the content.

## Local development

```bash
npm ci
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
public/                     CV, portrait, favicon, social preview image, robots.txt
src/data/content.js         ← all site content
src/seo.js                  builds <head> meta tags + JSON-LD from content.js
src/citation.js             IEEE / BibTeX citation formatters
src/App.jsx                 page layout and sections
src/components/             section, publication list and icon components
src/hooks.js                theme, scroll-spy and clipboard helpers
src/entry-server.jsx        server render used for pre-rendering
scripts/prerender.mjs       validates assets, anchors and citations, writes HTML and sitemap
src/index.css               colour tokens (light / dark), typography, base styles
```

Fonts (Source Serif 4 and Inter) are bundled with the site, so no external font service is needed.
