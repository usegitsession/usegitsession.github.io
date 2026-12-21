import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import readme from './readme-plugin.js'

// BASE_PATH is set by the deploy workflow from the repo's Pages settings:
// '/' on usegitsession.github.io or a custom domain. Locally it defaults to '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), readme()],
})
