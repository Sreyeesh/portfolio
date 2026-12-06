# Upwork profile text

Paste into Upwork by hand. **1:1 with LinkedIn and the site:** every line here is copied from
`docs/linkedin.md` (title, overview, experience) or from the site content (`src/content/site.ts` services,
`src/content/projects.yml` projects). When one of those changes, change this file the same way.
No differences: the LinkedIn headline was shortened to fit Upwork's 70-character title, and the
LinkedIn About has no link because Upwork does not allow one in the overview.

TO FILL IN MYSELF: fixed prices for the Project Catalog offers.

## Title (70 characters max)

Same as the LinkedIn headline:

Full-Stack Developer | Python, Django, React, TypeScript, PostgreSQL

## Hourly rate

$75 per hour. Upwork's service fee comes out of what I receive.

## Location

Oregon, United States (set it: the profile currently shows "…").

## Overview

Same as the LinkedIn About, without the portfolio link:

I build production web applications end to end: PostgreSQL and Django REST APIs on the back end, React and TypeScript on the front end, shipped with Docker and CI/CD.

I built and run ToucanTutoring, my own work management and billing app. It replaced a Notion and spreadsheet workflow with one app that tracks sessions, budgets and invoices, generates invoice PDFs with amounts calculated server-side, and warns about duplicate sessions to prevent double billing. It is tested with the Django test runner, Vitest and React Testing Library, and runs on Docker with GitHub Actions CI, encrypted backups and tested restores.

As a contract developer at Thorgate, I built full-stack features for opera.ee, the Estonian National Opera's live ticketing and payments platform, and integrated external ticketing and payment provider APIs into its REST API layer.

Before software, I spent 15 years in animation, VFX and games at studios including Blizzard Entertainment, Walt Disney Animation Studios, Boulder Media and FuseFX, writing Python and Bash tools that removed manual work and running Linux render fleets across on-premise and cloud capacity. I also worked as a DevOps engineer on a regulated internet voting platform.

I learned all of it on the job. I do the work by hand until I understand it, then I automate it. I develop daily with Claude Code and review every AI-generated change before it ships.

Open to full-time roles and freelance projects. US citizen, no sponsorship needed.

## Skills (15, in this order)

Same 15, same order, as the LinkedIn Skills section:

Python · Django · React · TypeScript · PostgreSQL · Django REST Framework · JavaScript · Node.js · REST APIs · MySQL · Docker · GitHub Actions · GitLab CI/CD · AWS · Playwright

## Portfolio (the same 4 items as LinkedIn Featured and Projects)

### ToucanTutoring
- **Role:** Designed, built and run it end to end.
- **Description:** My own work management tool, like a self-built Monday.com. It replaced a Notion and spreadsheet setup with one app where I track work, hours, budgets and invoices.
  - Generates client invoice PDFs from session data, with amounts calculated server-side rather than in the browser.
  - Warns about duplicate sessions to prevent double billing.
  - API secured with DRF token and Django session authentication, with admin operations restricted to staff accounts.
  - Tested with the Django test runner, Vitest and React Testing Library.
  - GitHub Actions CI runs linting, tests, migration checks and builds on every change.
  - Deployed with Docker Compose, with separate development and production stacks.
  - Secrets and backups encrypted with age, with restore drills to confirm backups work.
- **Skills:** Django REST Framework, React, JavaScript, PostgreSQL, Docker Compose, GitHub Actions
- **Media:** demo video https://youtu.be/PWiBo8uNvcA

### opera.ee
- **Role:** Senior full-stack developer (contract) on the Thorgate team.
- **Description:** The Estonian National Opera's live website and ticketing platform. I contributed features as a contract developer at Thorgate.
  - Contributed to the online intermission pre-order system, letting guests reserve refreshments ahead of time with Estonian bank payments.
  - Integrated external ticketing and payment provider APIs, including Koobin, into the platform's REST API layer within the existing PostgreSQL data model, replacing a multi-redirect booking flow with seat previews and multi-performance booking.
  - Tested the ticketing and payment integration with Playwright and Postman.
  - Fixed a Python and Ansible version conflict that was breaking the deployment pipeline.
- **Skills:** Python, Django, REST APIs, React, TypeScript, Playwright, GitLab CI/CD, Ansible
- **Link:** https://www.opera.ee

### sreyeeshgarimella.com
- **Role:** Designed and built it.
- **Description:** My portfolio and CV site, built as a typed, tested and accessible React app.
  - All content comes from one typed data file, so a missing field fails the build.
  - Mobile first and built to WCAG 2.2 AA, with automated accessibility tests.
  - GitHub Actions runs lint, tests and build, then deploys to GitHub Pages.
- **Skills:** React, TypeScript, Vite, Tailwind CSS, Vitest, React Testing Library, GitHub Actions, GitHub Pages
- **Links:** https://sreyeeshgarimella.com and https://github.com/Sreyeesh/portfolio

### PyCon Estonia 2025: Python in the Film Industry
- **Role:** Speaker.
- **Description:** My talk at PyCon Estonia 2025, Python in the Film Industry.
- **Skills:** Python
- **Link:** https://www.youtube.com/watch?v=D588wFHuzZo

## Project Catalog (the site's four Services, same titles and deliverables)

Prices: TO FILL IN.

1. **Replace spreadsheets with an app**
   Turn a manual workflow in spreadsheets, Notion or email into one app that does the tracking and calculations for you.
   Includes: walkthrough of your current process · app built around how your team actually works · reports and PDF exports, such as invoices.
2. **Full-stack web apps**
   Custom web applications with a Django or Node.js backend and a React front end, from first version to production.
   Includes: REST API and PostgreSQL database · React and TypeScript front end · login and role-based access · automated tests.
3. **CI/CD and deployment**
   Set up automated testing and deployment so every change is checked and shipped the same way.
   Includes: GitHub Actions or GitLab CI pipelines · Docker and Docker Compose setup · encrypted secrets and tested backups.
4. **Automation and Python tools**
   Scripts and internal tools that remove repetitive manual work, built on 15 years of pipeline tooling in VFX and games.
   Includes: Python and Bash automation · reporting and monitoring tools · documentation your team can follow.

## Employment history

Copy each role from the **Experience** section of `docs/linkedin.md` unchanged: same titles, dates and bullets.

## Education, certifications and languages

Copy from `docs/linkedin.md` unchanged.

## Before anything else

Verify your identity (the "Verify your identity" link next to your name). Unverified profiles rank lower and clients trust them less.
