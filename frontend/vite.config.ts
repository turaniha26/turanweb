import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: { __BUILD_TIME__: JSON.stringify(Date.now()) },
})
