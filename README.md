# Sreyeesh Garimella - DevOps & Infrastructure Engineer

Personal portfolio and CV site for Sreyeesh Garimella, a DevOps & Infrastructure Engineer with 10 years running Linux compute at production scale across regulated platforms, web applications, and VFX/animation render pipelines.

**Live site:** [https://sreyeeshgarimella.com](https://sreyeeshgarimella.com)

[![Sreyeesh Garimella, DevOps and Infrastructure Engineer](public/og-image.png)](https://sreyeeshgarimella.com)

## What's worth noticing

- **Schema-validated YAML content:** All site copy lives in `src/content/*.yml`, is compiled into plain JS modules at build time by a custom Vite plugin in [`vite.config.ts`](vite.config.ts) (so no YAML parser ships to the browser), and is validated at load and test time by `z.strictObject` schemas in [`src/content/schema.ts`](src/content/schema.ts) (`zod/mini`). Typos, missing fields, or unknown keys fail the build immediately.
- **WCAG 2.2 AA accessibility with automated `axe-core` tests:** Every route is audited by `axe-core` in [`src/App.test.tsx`](src/App.test.tsx), alongside semantic landmarks, keyboard navigation, skip links, visible focus outlines, and `prefers-reduced-motion` support.
- **Lighthouse CI score gates:** Every pull request and push to `main` runs Lighthouse CI across all four routes (`/`, `/projects/`, `/experience/`, `/contact/`) via [`lighthouserc.json`](lighthouserc.json), failing the build if Performance drops below `90` or Accessibility, Best Practices, or SEO drop below `95`.
- **Static per-route HTML, SEO, and Open Graph tags:** [`vite.config.ts`](vite.config.ts) reads [`src/content/pages.ts`](src/content/pages.ts) at build time to emit dedicated HTML files for each route (plus `404.html`, `sitemap.xml`, and `robots.txt`) with canonical URLs and Open Graph tags, so direct refreshes and LinkedIn/Slack link previews work cleanly on GitHub Pages.
- **Docker-first local workflow:** [`compose.yaml`](compose.yaml) runs Node 22 (`node:22`) as your host `UID:GID` so nothing needs to be installed on the host and generated files keep your user ownership.
- **1:1 synced career assets:** Paste-ready LinkedIn copy ([`docs/linkedin.md`](docs/linkedin.md)), printable resume source ([`docs/resume/resume.html`](docs/resume/resume.html) -> [`public/Sreyeesh_Garimella_DevOps_Infrastructure_Engineer_Resume.pdf`](public/Sreyeesh_Garimella_DevOps_Infrastructure_Engineer_Resume.pdf) and [`docs/resume.pdf`](docs/resume.pdf)), and the social preview card ([`docs/og-image.html`](docs/og-image.html) -> [`public/og-image.png`](public/og-image.png)) stay synchronized with `src/content/*.yml` in the same branch.

## Stack

- **App:** React 19, TypeScript, Vite, Tailwind CSS, React Router, Zod (`zod/mini`)
- **Testing and quality:** Vitest, React Testing Library, `axe-core`, ESLint, Lighthouse CI
- **Build and delivery:** Docker Compose (`node:22`), GitHub Actions, GitHub Pages

## Run it locally

All commands run inside Docker via [`compose.yaml`](compose.yaml) (no local Node installation required):

```bash
# Install dependencies
docker compose run --rm dev npm install

# Start the Vite dev server at http://localhost:5173
docker compose up

# Run ESLint
docker compose run --rm dev npm run lint

# Run unit and axe-core accessibility tests once (use npm run test:watch for watch mode)
docker compose run --rm dev npm test

# Type-check and build production static files into dist/
docker compose run --rm dev npm run build

# Build and preview dist/ at http://localhost:4173
docker compose --profile preview up preview
```

To rebuild the downloadable resume PDF from [`docs/resume/resume.html`](docs/resume/resume.html) using Dockerized headless Chromium:

```bash
./docs/resume/build.sh
```

## Project structure

```text
.
├── .github/workflows/  GitHub Actions CI, Lighthouse CI, and GitHub Pages deploy (ci.yml)
├── docs/               Synced LinkedIn copy (linkedin.md), resume HTML/PDF build (resume/), OG card source (og-image.html)
├── public/             Static files served at site root (resume PDF, og-image.png, favicons)
└── src/
    ├── assets/         Optimized photos and SVG logos bundled by Vite
    ├── components/     Reusable UI components (Header, Footer, CareerTimeline, BentoGrid, ProjectCarousel, etc.) and tests
    ├── content/        YAML content models, zod/mini strictObject schemas (schema.ts), route metadata (pages.ts), and tests
    ├── lib/            Pure career/link helpers and custom React hooks (theme, scroll reveal, document meta)
    ├── pages/          Route pages (Home, Projects, Experience, Contact, NotFound)
    └── test/           Vitest setup and shared test helpers
```

## Testing and CI/CD

The repository follows a two-step release flow (no direct pushes to `dev` or `main`):

```text
feature branch (off dev) -> PR -> dev -> release PR -> main -> GitHub Pages (sreyeeshgarimella.com)
```

On every pull request and push to `main`, [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs:

1. **Lint, test, and build (`check` job on `ubuntu-latest`, Node 22):** `npm ci`, `npm run lint`, `npm test` (unit, Zod schema, and `axe-core` route audits), `npm run build`, and `npx @lhci/cli@0.16.1 autorun`. Lighthouse reports in `.lighthouseci` are uploaded as workflow artifacts for 14 days.
2. **Deploy to GitHub Pages (`deploy` job, `main` pushes only):** rebuilds `dist/`, uploads the Pages artifact, and deploys via `actions/deploy-pages` with an automatic 60-second retry if GitHub Pages returns a transient failure. Concurrency cancels outdated PR runs while never interrupting an in-progress `main` deployment.

## Quality bar

Tracked in [`PLAN.md`](PLAN.md) and enforced through automated checks:

- **Mobile-first and responsive:** clean layout down to `320px` width with no horizontal scroll, `44x44px` minimum tap targets, and `16px` readable base typography.
- **Accessibility (WCAG 2.2 AA):** semantic landmarks, ordered headings, keyboard-only navigation with visible focus outlines, `4.5:1` text contrast, `prefers-reduced-motion` support, and automated `axe-core` tests on every route.
- **Performance and SEO:** `90+` Performance and `95+` Accessibility, Best Practices, and SEO enforced by Lighthouse CI, unique per-route titles/descriptions, Open Graph metadata, `sitemap.xml`, `robots.txt`, and `404.html`.
- **Content hygiene:** zero em dashes anywhere in site content (enforced by [`src/content/site.test.ts`](src/content/site.test.ts)), email-only contact, and 1:1 parity across the site, resume PDF, and LinkedIn profile.
