import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  // Netlify serves from the domain root (VITE_BASE=/).
  // GitHub Pages builds keep the default project subpath.
  base: process.env.VITE_BASE ?? '/fatiha-portfolio/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
