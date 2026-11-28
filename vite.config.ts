import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths work both at the domain root (Docker/nginx) and
  // under the /Text2Shop/ subpath used by GitHub Pages project sites.
  base: './',
})
