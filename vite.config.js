import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// This repository is a GitHub *user* site (amirhossein-ansari.github.io),
// so the site is served from the domain root and the base path is '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
