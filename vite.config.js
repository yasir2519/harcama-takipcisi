import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Göreli yollar: site hem Netlify'da hem GitHub Pages alt klasöründe çalışır
  base: './',
})
