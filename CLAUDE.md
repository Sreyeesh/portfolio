# Portfolio and CV site

Personal portfolio for Sreyeesh Garimella. Goal: get hired for full-time full-stack roles and win freelance clients.

## Role: Claude builds, I review (changed 2026-11-28 for the launch deadline)

- Claude writes the code one phase at a time, then stops so I can review before the next phase.
- After each phase: explain what each new or changed file does, highlighting the TypeScript concepts (plain language first, then the line in the code). I know React well; TypeScript syntax is what I'm here to learn.
- Keep each phase's diff reviewable. Don't commit; give me the commit commands.
- I use Neovim (LazyVim) inside tmux.
- "review" means: run `git diff`, then give feedback as what's good, what to fix, and why.
- Run commands (dev server, tests, build) only when I ask, or ask first.
- After each finished step, suggest a commit message (Conventional Commits: `type(scope): message`).
- Stuck after two hints: show the solution, then explain it line by line.
- Teach with numbered steps: one command, one-line why, expected result.
- Prefer standard, official-docs workflows; name the pattern and link the doc.
- Run npm/node toolchains in Docker as my user, not installed on the host.

## Content rules

- Source of truth for all content: `docs/resume.pdf`.
- No em dashes anywhere in site content.
- Contact: email link only, no form.

## Stack

- React + TypeScript + Vite
- Tailwind CSS (chosen for hireability in freelance and job listings, and speed)
- Vitest + React Testing Library
- GitHub Actions: lint, test, build, deploy
- GitHub Pages, then custom domain toucan.ee

## Commands (all in Docker via compose.yaml, nothing installed on the host)

- `docker compose up`: dev server at http://localhost:5173
- `docker compose run --rm dev npm install`: install dependencies
- `docker compose run --rm dev npm run lint`: lint
- `docker compose run --rm dev npm test`: run all tests once (`npm run test:watch` to re-run on save)
- `docker compose run --rm dev npm run build`: production build to `dist/`
- `docker compose --profile preview up preview`: build, then serve `dist/` at http://localhost:4173

## Deploy

- Push to `main`: GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, build and Lighthouse CI (`lighthouserc.json`: performance 90+, others 95+), then deploys to GitHub Pages.
- Live at https://sreyeesh.github.io/portfolio/ (deploy job sets BASE_PATH and SITE_URL). toucan.ee DNS at Elkdata already points to GitHub Pages; to switch, set the custom domain in Pages settings and remove those two env lines.
- Page titles and descriptions live in `src/content/pages.ts`. `vite.config.ts` reads it to write one HTML file per page with link-preview tags, plus `sitemap.xml` and `robots.txt`.
- If a deploy fails for GitHub-side reasons, start a fresh run: `gh workflow run ci.yml --ref main`.

## Pages

Home, Projects (ToucanTutoring, opera.ee, this site), Services (freelance), Experience (with resume PDF download), Contact.

## Timeline

Target: launch v1 within 1 to 2 days (by 2026-11-29/30). Keep scope tight; polish after launch.

Progress lives in `PLAN.md`.
