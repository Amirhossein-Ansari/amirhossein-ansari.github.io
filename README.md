# Amir Hossein Ansari — Academic Homepage

Source of **https://amirhossein-ansari.github.io/** — built with React, Vite and Tailwind CSS, and deployed automatically to GitHub Pages.

## Updating the content

All text on the site lives in **`src/data/content.js`** — profile, biography, news, publications, education, experience, projects, teaching, service, honors and skills. Edit that file, then commit and push to `main`; the GitHub Actions workflow rebuilds and redeploys the site in about a minute.

- **New paper:** add an entry at the top of `publications` (`type` is `"journal"` or `"conference"`; `tag` is the short badge such as `"TPDS"`).
- **News:** add an item at the top of `news`; `highlight: true` adds a small gold marker.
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

`.github/workflows/deploy.yml` builds the site and publishes `dist/` on every push to `main`. In the repository, **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Project structure

```
index.html                  page shell, SEO / social meta tags, structured data
public/                     CV, portrait, favicon, social preview image, robots.txt, sitemap.xml
src/data/content.js         ← all site content
src/App.jsx                 page layout and sections
src/components/             section, publication list and icon components
src/hooks.js                theme, scroll-spy and reveal helpers
src/index.css               colour tokens (light / dark), typography, base styles
```

Fonts (Source Serif 4 and Inter) are bundled with the site, so no external font service is needed.
