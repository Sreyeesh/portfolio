# Upwork profile text

Paste into Upwork by hand. **1:1 with LinkedIn and the site:** every line here is copied from
`docs/linkedin.md` (title, overview, experience) or from the site content (`src/content/site.ts` services,
`src/content/projects.yml` projects). When one of those changes, change this file the same way.
LinkedIn leads since 2026-12-13 (DevOps & Production Support positioning). Only difference: the LinkedIn
headline is cut to its first half to fit Upwork's 70-character title.

TO FILL IN MYSELF: fixed prices for the Project Catalog offers.

## Title (70 characters max)

First half of the LinkedIn headline (65 characters):

DevOps & Production Support Engineer | Python, Linux, AWS, Docker

## Hourly rate

$75 per hour. Upwork's service fee comes out of what I receive.

## Location

Oregon, United States (set it: the profile currently shows "…").

## Overview

Same as the LinkedIn About, word for word (1,585 characters, under Upwork's 5,000 limit):

I automate, scale and support reliable production systems, keeping Linux infrastructure, hybrid cloud workloads and Python applications running under hard deadlines.

Over the past 15+ years, I have worked in high-stakes environments where downtime is not an option:

- DevOps and regulated infrastructure: managed AWS, Docker, Ansible and GitLab CI/CD pipelines in a regulated environment at Smartmatic-Cybernetica, using Grafana and the ELK Stack for monitoring and root-cause analysis.
- Production Linux, observability and hybrid cloud: built Python and Bash automation and supported Linux render farms across on-premise, AWS and Google Cloud (CPU and GPU workloads) at Blizzard Entertainment and Boulder Media, including a 200+ node fleet at Boulder Media, and automated pipeline work for artists at Walt Disney Animation Studios.
- Backend Python and integrations: delivered production Python/Django services, third-party API integrations (Koobin ticketing and payments for the Estonian National Opera), automated billing workflows and automated testing (Playwright, Vitest).

I am also active in the Python community, most recently speaking at PyCon Estonia 2025 on Python in the Film Industry.

Core stack: Python, Bash, Linux, AWS, Google Cloud (GCP), Docker, Ansible, GitLab CI/CD, Grafana, ELK Stack, PostgreSQL, Django, production support.

Based in the Portland, Oregon metro area and open to US remote (or Portland-area hybrid) roles in DevOps, Production Support and Backend Python Engineering. US citizen, no sponsorship needed. Feel free to reach out here or by email.

## Skills (15, in this order)

Same 15, same order, as the LinkedIn Skills section:

Python · Linux · AWS · Docker · GitLab CI/CD · Bash · Ansible · Google Cloud Platform (GCP) · Grafana · ELK Stack · Django · Django REST Framework · PostgreSQL · MySQL · GitHub Actions

## Portfolio (the same 4 items as LinkedIn Featured and Projects)

### ToucanTutoring
- **Role:** Designed, built and run it end to end.
- **Description:** My own work management tool, like a self-built Monday. It replaced a Notion and spreadsheet setup with one app where I track work, hours, budgets and invoices.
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
  - All content lives in YAML files checked by Zod schemas, so a typo or missing field fails the build.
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
