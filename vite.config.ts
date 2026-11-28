import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { navItems } from './src/navigation.ts'

// Every page path except "/", taken from the nav so they can't drift apart.
const staticRoutes = navItems.map((item) => item.to.replace(/^\//, ''))

/**
 * GitHub Pages only serves real files, so visiting /projects directly would
 * give a 404. After the build, copy index.html to projects/index.html (and so
 * on) so each page URL exists. 404.html makes unknown URLs show our
 * "Page not found" page instead of GitHub's.
 */
function staticRouteFiles(): Plugin {
  return {
    name: 'static-route-files',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir ?? 'dist'
      const indexHtml = join(outDir, 'index.html')

      for (const route of staticRoutes) {
        mkdirSync(join(outDir, route), { recursive: true })
        copyFileSync(indexHtml, join(outDir, route, 'index.html'))
      }
      copyFileSync(indexHtml, join(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // "/" locally and on toucan.ee. The GitHub Pages workflow sets
  // BASE_PATH=/portfolio/ because the site lives at sreyeesh.github.io/portfolio/.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), staticRouteFiles()],
  // https://vitest.dev/config/
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
