import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: { __BUILD_TIME__: JSON.stringify(Date.now()) },
  // manifest: lets scripts/prerender.ts link each page's CSS/JS chunk into its prerendered HTML
  build: { manifest: true },
})
