# Plan

Target: v1 live on GitHub Pages in 1 to 2 days. Phases 1 to 6 are v1. Phase 7 is after launch.

## Phase 1: Foundation
- [ ] Scaffold React + TypeScript with Vite
- [ ] Understand the TypeScript files: `tsconfig*.json`, `vite-env.d.ts`, `.tsx` vs `.ts`
- [ ] Add Tailwind
- [ ] git init, first commit, push to GitHub

## Phase 2: Content as data
- [ ] Define types for site content (profile, project, job, service)
- [ ] One typed data file with all content from `docs/resume.pdf`

## Phase 3: Components and pages
- [ ] Router and shared layout (header, nav, footer)
- [ ] Reusable components with typed props
- [ ] Home
- [ ] Projects: ToucanTutoring, opera.ee, this site
- [ ] Services
- [ ] Experience, with resume PDF download
- [ ] Contact (email link only)

## Phase 4: Styling and mobile layout
- [ ] Base typography and colors
- [ ] Responsive nav and layouts, mobile first

## Phase 5: Testing and CI/CD
- [ ] Vitest + React Testing Library setup
- [ ] Tests for key components and pages
- [ ] ESLint passing
- [ ] GitHub Actions: lint, test, build
- [ ] GitHub Actions: deploy to GitHub Pages

## Phase 6: Launch
- [ ] Page titles and meta descriptions
- [ ] Accessibility pass (keyboard, contrast, landmarks, alt text)
- [ ] Lighthouse audit, fix issues
- [ ] Custom domain toucan.ee (DNS + CNAME)
- [ ] Final content check: no em dashes, links work

## Phase 7: After launch
- [ ] Notes section for short learning posts
