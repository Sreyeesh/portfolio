# LinkedIn profile text

Paste into LinkedIn by hand. **LinkedIn leads:** since 2026-12-13 the site and `docs/resume/resume.html`
follow the LinkedIn profile. When a fact changes, change all of them in the same branch.
Rules: only things I actually did, no em dashes, zero NDA client names, no mentoring or coaching.
Target: DevOps & Infrastructure Engineer roles (US Remote / Hybrid) and infrastructure/automation consulting.
Synced 1:1 with the LinkedIn DevOps & Infrastructure Engineer update (issue #95), `src/content/*.yml`, and `docs/resume/resume.html`.

## Intro (the box at the top)

**Headline:**

DevOps & Infrastructure Engineer | Linux · AWS · GCP · CI/CD · Ansible · Python | VFX & Regulated Production Compute

(Short title on site and resume: `DevOps & Infrastructure Engineer`.)

**Location:** Newberg, OR

## Contact info

- **Email:** `toucan.sg@gmail.com` (remove `sgarime1@` from LinkedIn contact info)
- **Website:** https://sreyeeshgarimella.com (type: Personal)
- **GitHub:** https://github.com/Sreyeesh
- **Open to:** US Remote / Hybrid roles and infrastructure/automation consulting.

## Skills

**Top 10 LinkedIn pin order:**

Linux · Amazon Web Services (AWS) · GitLab CI/CD · Ansible · Docker · Python · Bash · PostgreSQL · Grafana · CloudFormation

(Remove `Django REST Framework`, `MySQL`, and `GCP` from Top Skills; keep them lower in the full skills list.)

**4-Domain Matrix (1:1 with site and resume):**

- **Cloud & Infrastructure:** Linux · AWS (CloudFormation, EC2, S3, VPC, IAM) · Batch & Distributed Compute Workflows · Google Cloud (GCP)
- **DevOps, Containers & CI/CD:** GitLab CI/CD · Ansible · Docker · Docker Compose · GitHub Actions · Git · Formal Change Control
- **Observability & Reliability:** Grafana · ELK Stack · Tractor · Deadline · Log & Incident Triage · Root Cause Analysis · Encrypted Backups & Restore Drills
- **Languages, Backend & Data:** Python · Bash · PostgreSQL · Lua · SQL · TypeScript · Django · Redis · Celery · Django REST Framework · MySQL

## About

10 years running Linux compute at production scale across regulated platforms, web applications, and VFX/animation render pipelines.

- Regulated & Cloud Infrastructure: At Smartmatic-Cybernetica, built GitLab CI/CD pipelines promoting application services across dev, staging, and audited production environments on a high-security internet voting platform; provisioned AWS infrastructure with CloudFormation (EC2, S3, VPC networking, IAM roles); wrote Ansible playbooks aligning local Ubuntu/Docker dev setups with AWS; applied SSH hardening, least-privilege IAM, and audit logging; and monitored service health and audit logs in Grafana and ELK.
- Consultancy & Automation: Through Toucan Studios OÜ / SG Production OÜ (client names withheld under NDA), operated AWS and GCP compute instances backing Redis and Celery worker fleets with self-service Python/Bash scripts for worker restarts, queue checks, and routine deployments; built Python and Lua lighting/pipeline automation tools for a major VFX studio and routed Tractor queue metrics into Grafana so leads could spot stuck jobs in real time; and run Toucan Tutoring (Django REST, PostgreSQL) as a Docker Compose stack with age-encrypted secrets, GitHub Actions CI gating every push, and regular backup restore tests.
- Web & Release Engineering: At Thorgate on the Estonian National Opera platform (opera.ee), fixed a Python/Ansible dependency conflict that had blocked automated deployments to restore same-day GitLab CI/CD releases, replaced multi-redirect checkout with interactive seat previews and intermission pre-orders (Django, React/TypeScript), and integrated the Koobin ticketing API with Estonian bank payments covered end to end with Playwright.
- Studio Render & Pipeline Ops: Ran on-premise Linux compute and hybrid AWS/GCP burst render farms across Blizzard Entertainment, Walt Disney Animation Studios, Boulder Media, Encore, FuseFX, and CoSA VFX, building Python and Bash automation for queue reporting, storage cleanup, node health checks, and ShotGrid/ftrack to Deadline/Tractor integration.

Speaker at PyCon Estonia 2025 on Python in the Film Industry: how Python automation, queue observability (Tractor, Grafana), and Linux/cloud compute workflows keep high-throughput studio pipelines running on strict delivery schedules.

Based in Newberg, OR. Open to US Remote / Hybrid roles and infrastructure/automation consulting. US Citizen (no sponsorship needed). Feel free to reach out here or by email.

## Featured and Projects (the same 5 items as the site: 4 projects + 1 talk)

Add each public item to **Featured** as a link, and add all items to **Projects** with this title, role, and description.

### ToucanTutoring
- **Role:** DevOps, infrastructure and backend engineer (built and operated end to end).
- **Link:** https://youtu.be/PWiBo8uNvcA (demo video)
- **Stack:** Docker Compose · GitHub Actions CI · Python / Django REST Framework · PostgreSQL · age encryption · React · Vitest
- **Description:**

End-to-end production service built, containerized, automated and operated to replace manual Notion and spreadsheet billing with one reliable, CI-gated system for tracking sessions, hours, budgets and invoices.

- Automated GitHub Actions CI pipeline running linting, Django and Vitest test suites, database migration checks and builds before every release.
- Containerized deployment with separate development and production Docker Compose stacks, age-encrypted secrets, automated database backups and regular backup restore tests.
- Replaced manual spreadsheet workflows with server-side PDF invoice generation and duplicate-session validation to prevent billing errors.
- Secured API endpoints with DRF token and Django session authentication, restricting administrative operations to staff accounts.

### Cloud & Client Infrastructure Automation (Toucan Studios OÜ)
- **Role:** DevOps & Automation Engineer (Owner) at Toucan Studios OÜ.
- **Stack:** AWS · GCP VMs · Redis · Celery · Linux CLI · Python · Bash · Lua · Tractor · Grafana
- **Description:**

Cloud operations, worker fleet automation, and VFX pipeline observability across NDA client engagements: replaced manual ops bottlenecks with self-service scripts and routed render queue telemetry into real-time dashboards.

- Operated AWS and GCP compute instances backing Redis and Celery worker fleets for production clients; wrote self-service Python and Bash scripts so engineering teams could trigger worker restarts, queue checks, and routine deployments without waiting on manual ops.
- Built Python and Lua lighting and pipeline automation tools for a major VFX studio and routed Tractor queue metrics into Grafana so leads could spot stuck jobs in real time instead of waiting on manual farm checks.
- Maintained consistent Linux and cloud compute configurations with predictable recovery workflows across AWS and GCP.

### opera.ee
- **Role:** Senior Full-Stack Developer (Part-time Contract) at Thorgate.
- **Link:** https://www.opera.ee
- **Stack:** Python · Django · GitLab CI/CD · Ansible · PostgreSQL · Docker · REST APIs · React · TypeScript · Playwright
- **Description:**

Production Python/Django ticketing and payment integrations for the Estonian National Opera, led by resolving a deployment-blocking Python/Ansible conflict to restore same-day GitLab CI/CD releases.

- Fixed a Python/Ansible dependency conflict that had blocked automated deployments, restoring same-day GitLab CI/CD releases.
- Replaced the multi-redirect checkout on the Estonian National Opera site (opera.ee) with interactive seat previews and intermission pre-orders in Django and React/TypeScript.
- Integrated the Koobin ticketing API with Estonian bank payments and covered checkout end to end with Playwright.

### sreyeeshgarimella.com
- **Role:** Designed, engineered and automated end to end.
- **Links:** https://sreyeeshgarimella.com and https://github.com/Sreyeesh/portfolio
- **Stack:** TypeScript · React · Zod · GitHub Actions · axe accessibility testing · Vite · Tailwind CSS · Vitest · GitHub Pages
- **Description:**

CI-validated portfolio and engineering site where strict Zod content schemas, automated WCAG 2.2 AA accessibility checks and Lighthouse CI gates verify every push before publishing to GitHub Pages.

- Enforces schema-validated YAML content models with Zod strictObject checks so typos, missing fields or unknown keys fail the build immediately.
- Runs automated linting, Vitest unit tests, WCAG 2.2 AA accessibility (axe) audits and Lighthouse CI performance gates on every push.
- Publishes automatically to GitHub Pages through a containerized development workflow and GitHub Actions deployment pipeline.

### PyCon Estonia 2025: Python in the Film Industry
- **Role:** Speaker.
- **Link:** https://www.youtube.com/watch?v=D588wFHuzZo
- **Description:**

How Python automation, queue observability (Tractor, Grafana), and Linux/cloud compute workflows keep high-throughput studio pipelines running on strict delivery schedules.

## Experience

Same 9 roles and bullets as `src/content/jobs.yml`, in strict reverse-chronological order (Thorgate above Smartmatic-Cybernetica).

### DevOps & Automation Engineer (Owner) · Toucan Studios OÜ / SG Production OÜ
Jul 2022 to Present · Remote

- Independent consultancy supporting VFX/animation studio pipelines and web platforms (client names withheld under NDA; Thorgate and Smartmatic contracts ran concurrently within this period).
- Operated AWS and GCP compute instances backing Redis and Celery worker fleets for production clients; wrote self-service Python/Bash scripts so engineering teams could trigger worker restarts, queue checks, and routine deployments without waiting on manual ops.
- Built Python and Lua lighting/pipeline automation tools for a major VFX studio and routed Tractor queue metrics into Grafana so leads could spot stuck jobs in real time instead of waiting on manual farm checks.
- Run Toucan Tutoring (Django REST, PostgreSQL) as a Docker Compose stack with age-encrypted secrets, GitHub Actions CI gating every push, and regular backup restore tests.

Skills: Linux · AWS · Docker · Docker Compose · GitHub Actions · Python · Bash · Lua · PostgreSQL · Grafana · Tractor · Redis · Celery · Google Cloud Platform (GCP)

### Senior Full-Stack Developer (Part-time Contract) · Thorgate
Mar 2026 to Apr 2026 · Tallinn, Estonia

- Fixed a Python/Ansible dependency conflict that had blocked automated deployments, restoring same-day GitLab CI/CD releases.
- Replaced the multi-redirect checkout on the Estonian National Opera site (opera.ee) with interactive seat previews and intermission pre-orders in Django and React/TypeScript.
- Integrated the Koobin ticketing API with Estonian bank payments and covered checkout end to end with Playwright.

Skills: GitLab CI/CD · Ansible · Python · Django · PostgreSQL · Docker · React · TypeScript · Playwright

### DevOps Engineer · Smartmatic-Cybernetica Centre of Excellence for Internet Voting
Jan 2024 to Aug 2024 · Tartu, Estonia

- Built the GitLab CI/CD pipelines promoting application services across dev, staging, and audited production environments on a high-security internet voting platform.
- Provisioned AWS infrastructure with CloudFormation across multiple environment stacks (EC2, S3, VPC networking, and IAM roles).
- Wrote Ansible playbooks that aligned local Ubuntu/Docker developer setups with AWS, reducing environment setup from manual multi-step configuration to a single automated playbook run.
- Applied agreed security controls (SSH hardening, least-privilege IAM, and audit logging) across every environment.
- Monitored service health and audit logs in Grafana and ELK to trace and resolve environment and pipeline issues during release cycles.

Skills: Linux · AWS · CloudFormation · GitLab CI/CD · Ansible · Docker · Grafana · ELK Stack

### Production Show Technician, In-Game Cinematics (Contract) · Blizzard Entertainment
May 2021 to Nov 2021 · Irvine, CA / Remote

- Ran Linux batch and render queues for the cinematics team across daily production deadlines.
- Replaced manual queue checks with automated Python and Bash status reports, eliminating repetitive daily handoffs for leads and artists.

Skills: Linux · Python · Bash

### Render Wrangler · Boulder Media
Nov 2019 to Jan 2021 · County Dublin, Ireland

- Ran a hybrid Linux render farm with AWS burst capacity, managing daily frame deliveries against broadcast deadlines.
- Managed shared production server storage with automated Python/Bash cleanup scripts and built Grafana views of farm health.

Skills: Linux · AWS · Python · Bash · Grafana

### Assistant Technical Director (Contract) · Walt Disney Animation Studios
Jul 2019 to Aug 2019 · Burbank, CA

- Wrote Python and Bash automation for production data tasks and debugged render and tool failures across departments.

### Pipeline Technical Director (Contract) · Encore
Dec 2018 to Feb 2019 · Burbank, CA

- Connected ShotGrid and ftrack to Deadline and Tractor job submission in Python, syncing the tracking database so artists stopped entering data twice.

### Render Wrangler (Contract) · FuseFX
Aug 2018 to Dec 2018 · Los Angeles, CA

- Split render load between on-prem Linux nodes and AWS/GCP burst capacity, balancing queue urgency against monthly cloud spend limits.
- Ran CPU and GPU (Redshift) queues across hybrid nodes and automated node monitoring and log triage in Python and Bash.

### Render Wrangler · CoSA VFX
Dec 2016 to Aug 2018 · Los Angeles, CA

- Administered on-prem Linux render nodes alongside AWS and GCP burst capacity, authoring Python and Bash node health checks.

## Education

Same 2 entries as `src/content/education.yml` (remove duplicate CSUN entry and remove `iAnimate.net`).

- California State University, Northridge · Coursework in Art & Animation · 2010 to 2012
- College of the Canyons · Associate of Arts, Art & Animation · 2007 to 2010

## Licenses and certifications cleanup checklist

Remove older beginner Codecademy/Coursera intro web/Python/CSS certificates from LinkedIn so the profile stays focused on senior DevOps & Infrastructure Engineering:

- Remove: `Build Front End Web Apps from Scratch`
- Remove: `Introduction to Python 3 Programming`
- Remove: `Front End web development basics with React.js`
- Remove: `Programming with Python`
- Remove: `Introduction to CSS Training`

## Languages

English (Native or bilingual) · Telugu (Native or bilingual) · Estonian (Elementary)
