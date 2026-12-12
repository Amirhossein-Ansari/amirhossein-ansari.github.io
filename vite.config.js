import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { buildHead } from './src/seo.js'

// Injects title / meta / JSON-LD generated from src/data/content.js
// into index.html, in both `npm run dev` and `npm run build`.
const academicHead = () => ({
  name: 'academic-head',
  transformIndexHtml(html) {
    return html.replace('<!--app-head-->', buildHead())
  },
})

// This repository is a GitHub *user* site (amirhossein-ansari.github.io),
// so the site is served from the domain root and the base path is '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), academicHead()],
})
