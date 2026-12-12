/* Builds the <head> tags (title, meta, Open Graph, JSON-LD) from content.js,
   so that profile data is never duplicated by hand in index.html.
   Used by the Vite plugin in vite.config.js (dev server and production build). */
import { bio, profile, researchThemes, site } from "./data/content.js";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildHead() {
  const abs = (p) => new URL(p, site.url).href;
  const sameAs = Object.values(profile.links);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateModified: site.lastUpdatedISO,
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      givenName: profile.givenName,
      familyName: profile.familyName,
      url: site.url,
      image: abs(profile.photo),
      email: `mailto:${profile.email}`,
      jobTitle: profile.role,
      description: bio[1],
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: profile.institution,
        url: profile.institutionUrl,
      },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Sharif University of Technology" },
        { "@type": "CollegeOrUniversity", name: "Shahed University" },
      ],
      knowsAbout: researchThemes.map((t) => t.title),
      sameAs,
    },
  };

  const tags = [
    `<title>${esc(site.title)}</title>`,
    `<meta name="description" content="${esc(site.description)}" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,
    `<link rel="canonical" href="${esc(site.url)}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:url" content="${esc(site.url)}" />`,
    `<meta property="og:title" content="${esc(`${profile.name} — Academic Homepage`)}" />`,
    `<meta property="og:description" content="${esc(site.description)}" />`,
    `<meta property="og:image" content="${esc(abs("/og-image.png"))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="profile:first_name" content="${esc(profile.givenName)}" />`,
    `<meta property="profile:last_name" content="${esc(profile.familyName)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  ];
  return tags.join("\n    ");
}
