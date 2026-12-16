import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { parse as parseYaml } from 'yaml'
import { pages, type PageMeta } from './src/content/pages.ts'

// The live address, used for canonical URLs, link previews and the sitemap.
const siteUrl = (process.env.SITE_URL ?? 'https://sreyeeshgarimella.com').replace(/\/$/, '')

/** Makes text safe to put inside an HTML attribute. */
function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

/** index.html with this page's title, description and link-preview tags. */
function htmlForPage(template: string, page: PageMeta, isNotFound: boolean): string {
  const url = siteUrl + page.path
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)

  const headTags = [
    isNotFound
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Sreyeesh Garimella" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Sreyeesh Garimella, DevOps and Infrastructure Engineer" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ')

  return template
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/s,
      `<meta name="description" content="${description}" />`,
    )
    .replace('  </head>', `    ${headTags}\n  </head>`)
}

/**
 * GitHub Pages only serves real files, so after the build this writes one
 * HTML file per page (projects.html and so on), each with its own title,
 * description and link-preview tags. Link previews on LinkedIn and Slack read
 * these tags without running JavaScript. Also writes 404.html (shown for
 * unknown URLs), sitemap.xml and robots.txt.
 */
/**
 * Lets src/content import .yml files. Each file becomes a plain JS module at
 * build time, so no YAML parser is shipped to the browser.
 * Docs: https://vite.dev/guide/api-plugin#transforms
 */
function yamlFiles(): Plugin {
  return {
    name: 'yaml-files',
    transform(code, id) {
      if (!id.endsWith('.yml')) return null
      return { code: `export default ${JSON.stringify(parseYaml(code))}`, map: null }
    },
  }
}

function staticPages(): Plugin {
  return {
    name: 'static-pages',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir ?? 'dist'
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const { notFound, ...realPages } = pages

      for (const page of Object.values(realPages)) {
        const html = htmlForPage(template, page, false)
        if (page.path === '/') {
          writeFileSync(join(outDir, 'index.html'), html)
          continue
        }
        // projects.html: GitHub Pages serves it at /projects with no redirect.
        // projects/index.html: so /projects/ (with a slash) works too.
        writeFileSync(join(outDir, `${page.path}.html`), html)
        mkdirSync(join(outDir, page.path), { recursive: true })
        writeFileSync(join(outDir, page.path, 'index.html'), html)
      }
      writeFileSync(join(outDir, '404.html'), htmlForPage(template, notFound, true))

      const urls = Object.values(realPages)
        .map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`)
        .join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
      writeFileSync(
        join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // The site is served from the root of sreyeeshgarimella.com. Set BASE_PATH only to host
  // it under a sub-path, e.g. BASE_PATH=/portfolio/ on a github.io project URL.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), yamlFiles(), staticPages()],
  // https://vitest.dev/config/
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
