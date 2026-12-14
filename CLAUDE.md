# Portfolio and CV site

Personal portfolio for Sreyeesh Garimella. Goal: get hired for DevOps, Production Support and Backend Python roles (US remote or Portland-area hybrid), full-time only, no freelance. Positioning: DevOps & Production Support Engineer, since 2026-12-13.

## Role: per issue, I write it (`learn`) or Claude builds it (`ai-build`)

I'm a self-taught developer: I want to learn properly while using AI. My daily editor is Neovim (LazyVim, in WSL), and I'm learning Linux every day. Full process in `SPRINTS.md`.

- **`learn` issues:** I write the code. Explain the concept first (plain language, then the smallest example), then review my changes with `git diff` when I say "review": what's good, what to fix, and why. After two hints, show the solution and explain it line by line. I run git, `gh` and Docker myself; give me the command and a one-line why. Suggest one Neovim (LazyVim) and one Linux/CLI skill that fits the task.
- **`ai-build` issues:** Claude builds on a feature branch, then explains each new or changed file, highlighting the TypeScript concepts. Show each command before running it.
- Never work directly on `dev` or `main`. Each change gets a short branch off `dev` (`feat/…`, `fix/…`, `content/…`, `chore/…`), merged into `dev` by pull request; `dev` goes to `main` by pull request to release. `main` is live on sreyeeshgarimella.com. Only commit or push when I ask.
- I know React well; TypeScript syntax is what I'm here to learn.
- Project setup (issues, board, milestones, Slack updates) is Claude's job, following `SPRINTS.md`. Show every Slack message before posting; only post to `#toucan-site`.
- "review" means: run `git diff`, then give feedback as what's good, what to fix, and why.
- Run commands (dev server, tests, build) only when I ask, or ask first.
- After each finished step, suggest a commit message (Conventional Commits: `type(scope): message`).
- Stuck after two hints: show the solution, then explain it line by line.
- Teach with numbered steps: one command, one-line why, expected result.
- Prefer standard, official-docs workflows; name the pattern and link the doc.
- Run npm/node toolchains in Docker as my user, not installed on the host.

## Content rules

- Source of truth for all content: my LinkedIn profile (paste-ready copy in `docs/linkedin.md`), then `docs/resume/resume.html`.
- Site, resume and LinkedIn (`docs/linkedin.md`) say the same thing 1:1. When one changes, change all of them in the same branch.
- No em dashes anywhere in site content.
- Contact: email link only, no form.

## Stack

- React + TypeScript + Vite
- Tailwind CSS (chosen for hireability in job listings, and speed)
- Vitest + React Testing Library
- GitHub Actions: lint, test, build, deploy
- GitHub Pages, then custom domain sreyeeshgarimella.com

## Commands (all in Docker via compose.yaml, nothing installed on the host)

- `docker compose up`: dev server at http://localhost:5173
- `docker compose run --rm dev npm install`: install dependencies
- `docker compose run --rm dev npm run lint`: lint
- `docker compose run --rm dev npm test`: run all tests once (`npm run test:watch` to re-run on save)
- `docker compose run --rm dev npm run build`: production build to `dist/`
- `docker compose --profile preview up preview`: build, then serve `dist/` at http://localhost:4173

## Deploy

- Push to `main`: GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, build and Lighthouse CI (`lighthouserc.json`: performance 90+, others 95+), then deploys to GitHub Pages.
- Live at https://sreyeeshgarimella.com (custom domain in the repo's Pages settings, HTTPS enforced; DNS at Cloudflare, every record DNS only, points to GitHub Pages). toucan.ee, the old address, redirects to the same page here through the `Sreyeesh/toucan-ee-redirect` Pages site, and its DNS stays at Elkdata because it also carries email.
- Page titles and descriptions live in `src/content/pages.ts`. `vite.config.ts` reads it to write one HTML file per page with link-preview tags, plus `sitemap.xml` and `robots.txt`.
- If a deploy fails for GitHub-side reasons, start a fresh run: `gh workflow run ci.yml --ref main`.

## Pages

Home, Projects (ToucanTutoring, opera.ee, this site), Experience (with resume PDF download), Contact. The Services page was removed on 2026-12-14 (full-time only); `/services` redirects to Contact.

## Timeline

Target: launch v1 within 1 to 2 days (by 2026-11-29/30). Keep scope tight; polish after launch.

Progress lives in `PLAN.md`.
