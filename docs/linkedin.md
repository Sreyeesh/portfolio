# LinkedIn profile text

Paste into LinkedIn by hand. Source of truth is `docs/resume/resume.html`: when a fact changes there, change it here too.
Rules: only things I actually did, no em dashes, no mentoring or coaching. Target: full-stack roles.
Built from my LinkedIn export of December 2026, cleaned up and aligned with the resume.
**1:1 with `docs/upwork.md`:** headline, About, skills, projects, services, experience, education,
certifications and languages are word for word the same on LinkedIn and Upwork.

## Intro (the box at the top)

**Headline** (same as the Upwork title, which has a 70-character limit):

Full-Stack Developer | Python, Django, React, TypeScript, PostgreSQL

**Location:** Portland, Oregon Metropolitan Area (keep as is)

## Contact info

- **Website:** replace toucan.ee with https://sreyeeshgarimella.com (type: Portfolio)
- **Address:** remove the street address. City and state in the intro is enough, and it is visible to connections.
- Keep phone and email as they are.

## Skills (the same 15 as Upwork, in this order)

Python · Django · React · TypeScript · PostgreSQL · Django REST Framework · JavaScript · Node.js · REST APIs · MySQL · Docker · GitHub Actions · GitLab CI/CD · AWS · Playwright

Pin the first five as **Top skills**. Remove any other skills so the list matches Upwork.

## About

I build production web applications end to end: PostgreSQL and Django REST APIs on the back end, React and TypeScript on the front end, shipped with Docker and CI/CD.

I built and run ToucanTutoring, my own work management and billing app. It replaced a Notion and spreadsheet workflow with one app that tracks sessions, budgets and invoices, generates invoice PDFs with amounts calculated server-side, and warns about duplicate sessions to prevent double billing. It is tested with the Django test runner, Vitest and React Testing Library, and runs on Docker with GitHub Actions CI, encrypted backups and tested restores.

As a contract developer at Thorgate, I built full-stack features for opera.ee, the Estonian National Opera's live ticketing and payments platform, and integrated external ticketing and payment provider APIs into its REST API layer.

Before software, I spent 15 years in animation, VFX and games at studios including Blizzard Entertainment, Walt Disney Animation Studios, Boulder Media and FuseFX, writing Python and Bash tools that removed manual work and running Linux render fleets across on-premise and cloud capacity. I also worked as a DevOps engineer on a regulated internet voting platform.

I learned all of it on the job. I do the work by hand until I understand it, then I automate it. I develop daily with Claude Code and review every AI-generated change before it ships.

Open to full-time roles and freelance projects. US citizen, no sponsorship needed.

## Featured and Projects (the same 4 items as the Upwork Portfolio)

Add each to **Featured** as a link, and to the **Projects** section with this title, role and description.

### ToucanTutoring
- **Role:** Designed, built and run it end to end.
- **Link:** https://youtu.be/PWiBo8uNvcA (demo video)
- **Description:**

My own work management tool, like a self-built Monday.com. It replaced a Notion and spreadsheet setup with one app where I track work, hours, budgets and invoices.

- Generates client invoice PDFs from session data, with amounts calculated server-side rather than in the browser.
- Warns about duplicate sessions to prevent double billing.
- API secured with DRF token and Django session authentication, with admin operations restricted to staff accounts.
- Tested with the Django test runner, Vitest and React Testing Library.
- GitHub Actions CI runs linting, tests, migration checks and builds on every change.
- Deployed with Docker Compose, with separate development and production stacks.
- Secrets and backups encrypted with age, with restore drills to confirm backups work.

### opera.ee
- **Role:** Senior full-stack developer (contract) on the Thorgate team.
- **Link:** https://www.opera.ee
- **Description:**

The Estonian National Opera's live website and ticketing platform. I contributed features as a contract developer at Thorgate.

- Contributed to the online intermission pre-order system, letting guests reserve refreshments ahead of time with Estonian bank payments.
- Integrated external ticketing and payment provider APIs, including Koobin, into the platform's REST API layer within the existing PostgreSQL data model, replacing a multi-redirect booking flow with seat previews and multi-performance booking.
- Tested the ticketing and payment integration with Playwright and Postman.
- Fixed a Python and Ansible version conflict that was breaking the deployment pipeline.

### sreyeeshgarimella.com
- **Role:** Designed and built it.
- **Links:** https://sreyeeshgarimella.com and https://github.com/Sreyeesh/portfolio
- **Description:**

My portfolio and CV site, built as a typed, tested and accessible React app.

- All content comes from one typed data file, so a missing field fails the build.
- Mobile first and built to WCAG 2.2 AA, with automated accessibility tests.
- GitHub Actions runs lint, tests and build, then deploys to GitHub Pages.

### PyCon Estonia 2025: Python in the Film Industry
- **Role:** Speaker.
- **Link:** https://www.youtube.com/watch?v=D588wFHuzZo
- **Description:**

My talk at PyCon Estonia 2025, Python in the Film Industry.

## Services (the same 4 as the Upwork Project Catalog and the site's Services page)

Add in LinkedIn's **Services** section (Open to, then Providing services), each with its description.

1. **Replace spreadsheets with an app:** Turn a manual workflow in spreadsheets, Notion or email into one app that does the tracking and calculations for you.
2. **Full-stack web apps:** Custom web applications with a Django or Node.js backend and a React front end, from first version to production.
3. **CI/CD and deployment:** Set up automated testing and deployment so every change is checked and shipped the same way.
4. **Automation and Python tools:** Scripts and internal tools that remove repetitive manual work, built on 15 years of pipeline tooling in VFX and games.

## Experience

### Full-Stack Developer · Toucan Studios OÜ / SG Production OÜ
Jul 2022 to Present · Remote · Self-employed

Title change: "Full Stack Engineer" becomes "Full-Stack Developer", to match the resume and site.

- Designed, built and deployed ToucanTutoring end to end, a work management and billing web app with a PostgreSQL database, Django REST Framework API and React front end, and run it in production.
- Replaced a Notion and spreadsheet billing workflow with one app that tracks client sessions, budgets and invoices.
- Generated client invoice PDFs from session data, with amounts calculated server-side, and added duplicate-session warnings to prevent double billing.
- Secured the API with DRF token and Django session authentication, restricting admin operations to staff accounts.
- Wrote automated tests with the Django test runner, Vitest and React Testing Library, and reviewed every pull request before release.
- Run it with Docker Compose (separate development and production stacks), GitHub Actions CI (lint, tests, migration checks, build), and age-encrypted secrets and backups with tested restore drills.
- Built Node.js backend services and Python automation tools for animation and VFX clients, and managed cloud rendering on AWS and Google Cloud.
- Develop daily with Claude Code, reviewing every AI-generated change before it ships.

Skills: Django REST Framework · React · PostgreSQL · Docker · GitHub Actions

### Senior Full-Stack Developer (Part-time Contract) · Thorgate
Mar 2026 to Apr 2026 · Tallinn, Estonia · Contract

Title change: add "(Part-time Contract)", so the two months reads as a contract, not a short job.

- Built and shipped full-stack features for opera.ee, the Estonian National Opera's live ticketing and payments platform, using Python/Django and REST APIs on the back end and React with TypeScript on the front end.
- Integrated external ticketing and payment provider APIs, including Koobin, into the platform's REST API layer within the existing PostgreSQL data model, replacing a multi-redirect booking flow with seat previews and multi-performance booking.
- Contributed to the online intermission pre-order system, letting guests reserve refreshments ahead of time with Estonian bank payments.
- Tested the ticketing and payment integration end to end with Playwright and at the API level with Postman, tracking defects in Jira.
- Deployed releases through GitLab CI/CD with Docker executors and Ansible deployments across test and production.
- Diagnosed a pipeline-breaking Python and Ansible version conflict through root cause analysis on failed CI jobs, restoring the release path.
- Delivered in Agile Scrum sprints with code review, Jira and Confluence, using Claude and Codex for AI-assisted development and review.

Skills: Django · React · TypeScript · PostgreSQL · Playwright · GitLab CI/CD · Ansible

### DevOps Engineer · Smartmatic-Cybernetica Centre of Excellence for Internet Voting
Jan 2024 to Aug 2024 · Tartu, Estonia

- Built and maintained GitLab CI pipelines for automated build, test and deployment, cutting manual deployment steps.
- Automated configuration and deployments with Ansible playbooks and Bash scripts, reducing configuration drift.
- Containerized services with Docker to keep test and production environments consistent.
- Managed AWS infrastructure as code with CloudFormation inside a secure, regulated environment, making changes repeatable and auditable.
- Monitored services with Grafana and traced incidents to root cause with the ELK Stack.
- Reviewed infrastructure, deployment and automation changes before release, under formal change control and security controls.

Skills: GitLab CI/CD · Ansible · Docker · AWS · CloudFormation · Grafana · ELK Stack

### Production Show Technician (In-Game Cinematics) · Blizzard Entertainment
May 2021 to Nov 2021 · Remote

Title fix: remove the repeated " — Blizzard Entertainment" (it also has an em dash).

- Built Python and Bash tools for job triage, monitoring and automation across Deadline and Tractor render queues, cutting manual triage time.
- Administered a distributed Linux compute environment across cloud and on-premise infrastructure, optimizing cloud usage to reduce rendering costs.
- Triaged job and pipeline failures as first-line responder under tight deadlines, keeping cinematic production on schedule.

### Render Wrangler · Boulder Media
Nov 2019 to Jan 2021 · County Dublin, Ireland

- Owned availability and monitoring of a 200+ node Linux render fleet across physical machines, virtual machines and cloud, using Grafana to track fleet health.
- Wrote Python and Bash tools for fleet automation, job scheduling and reporting, cutting manual scheduling work.
- Optimized cloud burst capacity to reduce rendering costs during peak production.
- Turned repeat incidents into preventive fixes by reporting failure patterns to the technical team.

### Assistant Technical Director · Walt Disney Animation Studios
Jul 2019 to Aug 2019 · Burbank, California

- Wrote Python and Bash scripts to automate shot setup and repetitive pipeline tasks for artists.
- Troubleshot pipeline, tool and render failures across departments to keep shots moving.

### Pipeline Technical Director · Encore
Dec 2018 to Feb 2019 · Burbank, California

- Built Python and Bash tools to automate asset tracking in ShotGrid and ftrack and Deadline/Tractor job submission.
- Integrated SQL databases with production-tracking workflows and internal tools, improving data consistency.

### Render Wrangler · FuseFX
Aug 2018 to Dec 2018 · Los Angeles, California

- Built Python and Bash tools to automate compute monitoring and job coordination.
- Coordinated rendering on AWS and GCP alongside on-premise capacity, placing jobs against deadline and cost to reduce cloud spend.

### Render Wrangler · CoSA VFX
Dec 2016 to Aug 2018 · Los Angeles, California

- Built Python and Bash tools to automate Linux compute node administration and render monitoring.
- Managed queue efficiency, job priority and resource use, resolving or escalating failures to minimize artist downtime.

Remove "Held this role for nearly two years, the longest of my render wrangler engagements": the dates already show it.

### Production Support and Technical Roles · Various Studios
Jan 2007 to Jan 2016 · Los Angeles, California

- Administered Linux systems supporting production and pipeline workflows, and wrote early Python and Bash automation tools.

## Education

- California State University, Northridge · Art, Animation · 2010 to 2012
- College of the Canyons · Associate of Arts, Animation · 2007 to 2010
- iAnimate.net · Character Animation · 2013

Remove the second "California State University, Northridge · Art/Art Studies, General" entry: it is a duplicate.

## Licenses and certifications

- Build Front End Web Apps from Scratch
- Introduction to Python 3 Programming
- Front End web development basics with React.js
- Programming with Python
- Introduction to CSS Training
- Codecademy · Full-Stack Engineer career path · In progress

## Languages

English (Native or bilingual) · Telugu (Native or bilingual) · Estonian (Elementary)
