# LinkedIn profile text

Paste into LinkedIn by hand. **LinkedIn leads:** since 2026-12-13 the site, `docs/resume/resume.html` and
`docs/upwork.md` follow the LinkedIn profile. When a fact changes, change all of them in the same branch.
Rules: only things I actually did, no em dashes, no mentoring or coaching.
Target: DevOps, Production Support and Backend Python roles (US remote or Portland-area hybrid).
Built from my LinkedIn export of 2026-12-13, with the fixes from issue #79 applied.
**1:1 with `docs/upwork.md`:** headline, About, skills, projects, services, experience, education,
certifications and languages are word for word the same on LinkedIn and Upwork.

## Intro (the box at the top)

**Headline:**

DevOps & Production Support Engineer | Python, Linux, AWS, Docker, GitLab CI | Ex-Blizzard, Disney Animation | PyCon Speaker

Upwork's title has a 70-character limit, so it uses the first half: "DevOps & Production Support Engineer | Python, Linux, AWS, Docker".

**Location:** Portland, Oregon Metropolitan Area (keep as is)

## Contact info

- **Website:** https://sreyeeshgarimella.com (type: Personal)
- Keep phone as it is. Use the same email as the site (see #79).

## Skills (the same 15 as Upwork, in this order)

Python · Linux · AWS · Docker · GitLab CI/CD · Bash · Ansible · Google Cloud Platform (GCP) · Grafana · ELK Stack · Django · Django REST Framework · PostgreSQL · MySQL · GitHub Actions

Pin the first five as **Top skills** (now Django REST Framework, GCP and MySQL).

## About

I automate, scale and support reliable production systems, keeping Linux infrastructure, hybrid cloud workloads and Python applications running under hard deadlines.

Over the past 15+ years, I have worked in high-stakes environments where downtime is not an option:

- DevOps and regulated infrastructure: managed AWS, Docker, Ansible and GitLab CI/CD pipelines in a regulated environment at Smartmatic-Cybernetica, using Grafana and the ELK Stack for monitoring and root-cause analysis.
- Production Linux, observability and hybrid cloud: built Python and Bash automation and supported Linux render farms across on-premise, AWS and Google Cloud (CPU and GPU workloads) at Blizzard Entertainment and Boulder Media, including a 200+ node fleet at Boulder Media, and automated pipeline work for artists at Walt Disney Animation Studios.
- Backend Python and integrations: delivered production Python/Django services, third-party API integrations (Koobin ticketing and payments for the Estonian National Opera), automated billing workflows and automated testing (Playwright, Vitest).

I am also active in the Python community, most recently speaking at PyCon Estonia 2025 on Python in the Film Industry.

Core stack: Python, Bash, Linux, AWS, Google Cloud (GCP), Docker, Ansible, GitLab CI/CD, Grafana, ELK Stack, PostgreSQL, Django, production support.

Based in the Portland, Oregon metro area and open to US remote (or Portland-area hybrid) roles in DevOps, Production Support and Backend Python Engineering. US citizen, no sponsorship needed. Feel free to reach out here or by email.

## Featured and Projects (the same 4 items as the Upwork Portfolio)

Add each to **Featured** as a link, and to the **Projects** section with this title, role and description.

### ToucanTutoring
- **Role:** Designed, built and run it end to end.
- **Link:** https://youtu.be/PWiBo8uNvcA (demo video)
- **Description:**

My own work management tool, like a self-built Monday. It replaced a Notion and spreadsheet setup with one app where I track work, hours, budgets and invoices.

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

- All content lives in YAML files checked by Zod schemas, so a typo or missing field fails the build.
- Mobile first and built to WCAG 2.2 AA, with automated accessibility tests.
- GitHub Actions runs lint, tests and build, then deploys to GitHub Pages.

### PyCon Estonia 2025: Python in the Film Industry
- **Role:** Speaker.
- **Link:** https://www.youtube.com/watch?v=D588wFHuzZo
- **Description:**

My talk at PyCon Estonia 2025, Python in the Film Industry.

## Services (the same 4 as the Upwork Project Catalog and the site's Services page)

Open to, then Providing services.

- **Services provided** (pick from LinkedIn's list): Web Development, Application Development, Software Development, Database Development, Cloud Application Development
- **Location:** Newberg, Oregon, with "I can work remotely" ticked
- **Pricing:** starting at $75 per hour, same as Upwork
- **About** (500 characters max, this is 483):

DevOps and production support engineer with 15 years of keeping production running in animation, VFX and games, at studios including Walt Disney Animation Studios and Blizzard Entertainment. I build Python and Django backends, REST APIs and React front ends, and ship them with Docker and CI/CD. I can replace a spreadsheet workflow with a web app, build a full-stack app from scratch, set up CI/CD and deployment, or automate repetitive work with Python. US citizen, based in Oregon, working remotely.

## Experience

Each description is under 1,000 characters, Upwork's limit for employment descriptions. Same bullets as `src/content/jobs.yml`.

### Full-Stack Developer · Toucan Studios OÜ / SG Production OÜ
Jul 2022 to Present · Remote

- Architected, built and operate ToucanTutoring, a production web app (PostgreSQL, Django REST Framework, React) that replaced a manual Notion and spreadsheet workflow for tracking sessions, budgets and invoices.
- Engineered server-side PDF invoice generation and duplicate-session validation to keep billing accurate and prevent double charges.
- Secured the backend APIs with DRF token and Django session authentication, restricting admin actions to staff accounts.
- Built an automated testing and CI pipeline with GitHub Actions, the Django test runner, Vitest and React Testing Library, running linting, tests and migration checks on every change.
- Containerized and deployed separate development and production stacks with Docker Compose, with encrypted backups (age) and regular restore drills.
- Developed custom Python tools and Node.js services for animation and VFX clients.

Skills: Django REST Framework · PostgreSQL · Docker · GitHub Actions · React

### Senior Full-Stack Developer (Part-time Contract) · Thorgate
Mar 2026 to Apr 2026 · Tallinn, Estonia

- Delivered production full-stack features for the Estonian National Opera’s (opera.ee) ticketing and payments platform using Python, Django, React and TypeScript.
- Integrated third-party ticketing and payment provider APIs, including Koobin, replacing a multi-redirect checkout flow with direct seat previews.
- Contributed to the intermission pre-order system with Estonian bank payment integrations, and verified end-to-end API behavior with Playwright and Postman.
- Managed deployments through GitLab CI/CD, Docker and Ansible, resolving a pipeline-breaking Python and Ansible version conflict to restore automated releases.

Skills: Python · Django · GitLab CI/CD · Docker · Ansible · Playwright · TypeScript

### DevOps Engineer · Smartmatic-Cybernetica Centre of Excellence for Internet Voting
Jan 2024 to Aug 2024 · Tartu, Estonia

- Built and maintained GitLab CI/CD pipelines to automate build, test and deployment workflows across a secure, regulated internet voting platform.
- Automated server configuration and application deployments using Ansible playbooks and Bash scripts.
- Containerized core services with Docker to enforce environment parity between testing and production.
- Managed AWS infrastructure as code with CloudFormation under formal change-control and security review processes.
- Monitored system health with Grafana and traced production incidents to root cause using the ELK Stack.

Skills: GitLab CI/CD · Ansible · Docker · AWS · CloudFormation · Grafana · ELK Stack

### Production Show Technician (In-Game Cinematics) · Blizzard Entertainment
May 2021 to Nov 2021 · Remote

- Provided front-line technical production support and observability for In-Game Cinematics, monitoring render farm health, node performance and job telemetry across Tractor and Deadline queues.
- Built Python and Bash tools to automate job triage, failure detection and queue monitoring, cutting manual triage time and minimizing artist downtime.
- Administered a distributed Linux compute environment across on-premise and cloud infrastructure, optimizing cloud usage to reduce rendering costs.
- Tracked and escalated pipeline, software and infrastructure incidents to engineering and IT teams, keeping production supervisors updated on render delivery.

Skills: Python · Bash · Linux · Production Support

### Render Wrangler · Boulder Media
Nov 2019 to Jan 2021 · Dublin, Ireland

- Operated and monitored a 200+ node Linux render farm handling CPU and GPU rendering workloads (including Redshift) across on-premise infrastructure, AWS and Google Cloud.
- Prioritized render queues, allocated CPU and GPU node pools, and monitored compute and storage performance to meet daily studio deadlines.
- Wrote Python and Bash scripts to automate fleet management, job scheduling, error triage and operational reporting.
- Managed hybrid cloud burst capacity during peak production to balance throughput and reduce cloud rendering costs.

Skills: Linux · Python · Bash · AWS · Google Cloud Platform (GCP)

### Assistant Technical Director · Walt Disney Animation Studios
Jul 2019 to Aug 2019 · Burbank, CA

- Developed and maintained Python and Bash scripts to automate shot setup and eliminate repetitive pipeline tasks for production artists.
- Diagnosed and resolved pipeline, tool and render failures across departments to prevent bottlenecks and keep shots on schedule.
- Supported production data workflows and worked with Pipeline TDs and engineering teams to test software updates and resolve technical issues.

### Pipeline Technical Director · Encore
Dec 2018 to Feb 2019 · Burbank, CA

- Built, tested and maintained Python and Bash pipeline tools to automate asset tracking in ShotGrid and ftrack, and batch job submission to Deadline and Tractor.
- Integrated SQL databases with production-tracking workflows and internal studio tools to improve data consistency across departments.
- Served as a technical resource for production staff, troubleshooting pipeline bugs, validating tool updates and escalating complex issues to engineering.

### Render Wrangler · FuseFX
Aug 2018 to Dec 2018 · Los Angeles, CA

- Monitored and managed render queues for CPU and GPU workloads (Redshift), diagnosing failed jobs and optimizing resource allocation to meet delivery deadlines.
- Automated compute monitoring, log triage and job coordination with custom Python and Bash scripts.
- Managed hybrid rendering workloads across AWS, Google Cloud (GCP) and on-premise hardware, balancing turnaround time against cloud spend.

### Render Wrangler · CoSA VFX
Dec 2016 to Aug 2018 · Los Angeles, CA

- Administered Linux compute nodes and monitored render queues for CPU and GPU rendering (Redshift) across on-premise and cloud (AWS, Google Cloud) environments.
- Built Python and Bash automation tools for node health monitoring, queue management and failure escalation.
- Controlled job priority, CPU and GPU resource allocation, and incident triage to keep the render farm healthy and minimize artist downtime.

### Pipeline, Editing and Production Support Roles · Various Studios
2007 to 2016 · Los Angeles, CA and Remote

- Administered Linux systems supporting production and pipeline workflows, and wrote early Python and Bash automation tools.

## Education

- California State University, Northridge · Art, Animation · 2010 to 2012
- College of the Canyons · Associate of Arts, Animation · 2007 to 2010
- iAnimate.net · Character Animation · 2013

Remove the second "California State University, Northridge · Art/Art Studies, General" entry: it is a duplicate (still on LinkedIn as of 2026-12-13, see #79).

## Licenses and certifications

- Build Front End Web Apps from Scratch
- Introduction to Python 3 Programming
- Front End web development basics with React.js
- Programming with Python
- Introduction to CSS Training
- Codecademy · Full-Stack Engineer career path · In progress

## Languages

English (Native or bilingual) · Telugu (Native or bilingual) · Estonian (Elementary)
