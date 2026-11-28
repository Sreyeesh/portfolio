import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Every page path except "/". Keep in sync with src/navigation.ts.
const staticRoutes = ['projects', 'services', 'experience', 'contact']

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
  plugins: [react(), tailwindcss(), staticRouteFiles()],
})
