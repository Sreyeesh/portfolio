# Plan

Target: v1 live on GitHub Pages in 1 to 2 days. Phases 1 to 6 are v1. Phase 7 is after launch.

## Quality bar (every page, every step)

Built in from the start, checked by hand and by CI.

**Mobile and responsive**
- Mobile first: works at 320px wide with no horizontal scroll
- Tap targets at least 44x44px
- Readable text without zooming (16px base)

**Accessibility (WCAG 2.2 AA)**
- Semantic HTML: `header`, `nav`, `main`, `footer`, one `h1` per page, headings in order
- Everything works with keyboard only, visible focus outline
- "Skip to content" link
- Color contrast at least 4.5:1 for text
- Alt text on images, descriptive link text (no "click here")
- `lang="en"` on `<html>`
- Respect `prefers-reduced-motion`

**Performance**
- Optimized images (sized, modern formats, lazy loaded below the fold)
- Lighthouse 95+ in Performance, Accessibility, Best Practices, SEO

**SEO and sharing**
- Unique page title and meta description per page
- Open Graph tags so links look good on LinkedIn
- Favicon, 404 page

**Content**
- No em dashes
- All content comes from the typed data file

## Phase 1: Foundation
- [x] Scaffold React + TypeScript with Vite
- [x] Understand the TypeScript files: `tsconfig*.json`, `.tsx` vs `.ts`
- [x] Add Tailwind
- [x] git init, first commit
- [x] Create GitHub repo and push

## Phase 2: Content as data
- [x] Define types for site content (profile, project, job, service)
- [x] One typed data file with all content from `docs/resume.pdf`

## Phase 3: Components and pages
- [x] Router and shared layout (header, nav, footer, skip link)
- [x] Routing that survives refresh on static GitHub Pages (index.html copied per route + 404.html)
- [x] Reusable components with typed props
- [x] Home
- [x] Projects: ToucanTutoring, opera.ee, this site
- [x] Services (removed 2026-12-14, full-time only)
- [x] Experience, with resume PDF download
- [x] Contact (email link only)

## Phase 4: Styling and mobile layout
- [x] Base typography and colors
- [x] Responsive nav and layouts, mobile first

## Phase 5: Testing and CI/CD
- [x] Vitest + React Testing Library setup
- [x] Tests for key components and pages
- [x] Accessibility tests with axe (axe-core) on every page
- [x] ESLint passing
- [ ] `eslint-plugin-jsx-a11y` (blocked: no ESLint 10 support yet as of 2026-11; add when it lands)
- [x] GitHub Actions: lint, test, build
- [x] Vite `base` path set correctly for GitHub Pages (BASE_PATH env)
- [x] GitHub Actions: deploy to GitHub Pages

## Phase 6: Launch
- [x] Page titles and meta descriptions (per page, written into static HTML)
- [ ] Manual accessibility pass: keyboard only, screen reader (NVDA on Windows), 200% zoom
- [ ] Test on a real phone
- [x] Lighthouse audit, fix issues (perf 94-98, a11y/best practices/SEO 100)
- [x] Lighthouse CI in GitHub Actions (perf 90+, others 95+)
- [x] Open Graph tags and preview image
- [ ] Open Graph preview check (LinkedIn Post Inspector)
- [x] Custom domain toucan.ee, HTTPS enforced
- [x] Move to sreyeeshgarimella.com, toucan.ee redirects there
- [ ] Final content check: no em dashes, links work

## Phase 7: After launch
- [ ] Notes section for short learning posts
