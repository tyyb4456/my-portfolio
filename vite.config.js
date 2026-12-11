import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    assetsInlineLimit: 4096,
    // three.js (~250 KB gzip) only loads lazily with the hero scene.
    chunkSizeWarningLimit: 1000,
  },
})
