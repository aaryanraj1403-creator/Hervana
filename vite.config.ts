import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Use /Hervana/ for GitHub Pages builds, and / for Netlify/local/default hosting.
const base = process.env.GITHUB_PAGES === 'true' ? '/Hervana/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
