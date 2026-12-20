import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH is set by the deploy workflow from the repo's Pages settings:
// '/gitsession/' on opolomeji.github.io/gitsession, or '/' once a custom
// domain is set. Locally it defaults to '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
