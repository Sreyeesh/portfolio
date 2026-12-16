# LinkedIn profile text

Paste into LinkedIn by hand. **LinkedIn leads:** since 2026-12-13 the site and `docs/resume/resume.html`
follow the LinkedIn profile. When a fact changes, change all of them in the same branch.
Rules: only things I actually did, no em dashes, no mentoring or coaching.
Target: full-time DevOps & Production Engineer roles (US remote or Portland-area hybrid). No freelance.
Synced 1:1 with the DevOps & Production Engineer master resume blueprint, `src/content/*.yml`, and `docs/resume/resume.html`.

## Intro (the box at the top)

**Headline:**

DevOps & Production Engineer

(Optional LinkedIn keyword variant keeping the same positioning: `DevOps & Production Engineer | Linux, AWS & GCP, Docker, GitLab CI/CD, Python | Ex-Blizzard, Disney Animation | PyCon Speaker`.)

**Location:** Newberg, OR (Portland Metro) / Portland, Oregon Metropolitan Area

## Contact info

- **Open to:** turn off **Providing services** (full-time only). Keep **Finding a new job** on.
- **Website:** https://sreyeeshgarimella.com (type: Personal)
- Keep phone as it is. Use the same email as the site (`toucan.sg@gmail.com`).

## Skills (4-domain matrix, 1:1 with site and resume)

- **Cloud & Infrastructure:** Linux Administration · AWS (CloudFormation, EC2, S3) · Google Cloud (GCP) · Batch & Distributed Compute Workflows
- **DevOps, Containers & CI/CD:** Docker · Docker Compose · GitLab CI/CD · GitHub Actions · Ansible · Git · Formal Change Control
- **Observability & Reliability:** Grafana · ELK Stack · Tractor · Deadline · Log & Incident Triage · Root Cause Analysis · Encrypted Backups & Restore Drills
- **Languages, Backend & Data:** Python · Bash · Lua · SQL · TypeScript · Django · PostgreSQL · Redis · Celery

**LinkedIn paste order (pin the first five as Top skills):**

Linux · AWS · Docker · GitLab CI/CD · Python · Bash · Docker Compose · GitHub Actions · Ansible · Google Cloud Platform (GCP) · CloudFormation · Grafana · ELK Stack · PostgreSQL · Django · Redis · Celery · SQL · TypeScript · Lua

## About

15+ years keeping Linux systems, cloud environments (AWS & GCP), batch/compute workflows, and CI/CD pipelines reliable under hard production deadlines.

Over the past 15+ years, I have worked in high-stakes environments where downtime is not an option:

- Regulated DevOps and infrastructure as code: maintained GitLab CI/CD pipelines, Docker containers, Ansible automation, and AWS CloudFormation infrastructure under formal change control for a regulated internet voting platform at Smartmatic-Cybernetica, using Grafana and the ELK Stack for observability and root cause analysis.
- Containerized production services and client cloud automation: through Toucan Studios OÜ, I build, containerize, and operate production services and client infrastructure, including Docker Compose stacks, GitHub Actions CI, age-encrypted backups with restore drills, GCP/AWS background workers (Redis and Celery), and self-service Linux CLI automation, alongside Python/Django backend and pipeline work such as opera.ee.
- Production Linux, observability, and distributed compute: built Python and Bash automation and operated hybrid Linux render farms (up to 200+ nodes across on-premise, AWS, and GCP) with Tractor and Deadline at Blizzard Entertainment, Boulder Media, and Walt Disney Animation Studios.

I am also active in the Python community, speaking at PyCon Estonia 2025 on Python in the Film Industry: how Python automation, queue observability (Tractor, Grafana), and Linux/cloud compute workflows keep high-throughput studio pipelines running on strict delivery schedules.

Core stack: Linux Administration, AWS (CloudFormation, EC2, S3), GCP, Docker, Docker Compose, GitLab CI/CD, GitHub Actions, Ansible, Grafana, ELK Stack, Tractor, Deadline, Python, Bash, Lua, SQL, TypeScript, Django, PostgreSQL, Redis, Celery.

Based in Newberg, OR (Portland Metro) and open to US remote or Portland-area hybrid roles in DevOps and Production Engineering. US Citizen, no sponsorship needed. Feel free to reach out here or by email.

## Featured and Projects (the same 5 items as the site: 4 projects + 1 talk)

Add each to **Featured** as a link (where public), and to the **Projects** section with this title, role, and description.

### ToucanTutoring
- **Role:** DevOps, infrastructure and backend engineer (built and operated end to end).
- **Link:** https://youtu.be/PWiBo8uNvcA (demo video)
- **Stack:** Docker Compose · GitHub Actions CI · Python / Django REST Framework · PostgreSQL · Redis · age encryption · React · Vitest
- **Description:**

End-to-end production service built, containerized, automated and operated to replace manual Notion and spreadsheet billing with one reliable, CI-gated system for tracking sessions, hours, budgets and invoices.

- Automated GitHub Actions CI pipeline running linting, Django and Vitest test suites, database migration checks and builds before every release.
- Containerized deployment with separate development and production Docker Compose stacks, age-encrypted secrets, automated database backups and tested restore drills.
- Replaced manual spreadsheet workflows with server-side PDF invoice generation and duplicate-session validation to prevent billing errors.
- Secured API endpoints with DRF token and Django session authentication, restricting administrative operations to staff accounts.

### Cloud & Client Infrastructure Automation (Toucan Studios OÜ)
- **Role:** DevOps & Automation Engineer (Owner) at Toucan Studios OÜ.
- **Stack:** GCP VMs · AWS · Redis · Celery · Linux CLI · Python · Bash
- **Description:**

Cloud operations and internal automation case study: stabilized Linux worker infrastructure and replaced repetitive manual ops requests with self-service CLI tooling for non-infrastructure teams.

- Monitored storage and compute capacity on GCP VMs running background workers, proactively resolving bottlenecks to keep Redis and Celery queues healthy.
- Operated and maintained Linux and cloud workloads across GCP and AWS with consistent configuration and predictable recovery workflows.
- Built self-service Python and Bash CLI automation tooling so non-infrastructure teams could execute routine operational tasks independently and safely.

### opera.ee
- **Role:** Senior Full-Stack Developer (Part-time Contract) at Thorgate.
- **Link:** https://www.opera.ee
- **Stack:** Python · Django · GitLab CI/CD · Ansible · PostgreSQL · Docker · REST APIs · React · TypeScript · Playwright
- **Description:**

Production Python/Django ticketing and payment integrations for the Estonian National Opera, paired with GitLab CI/CD and Ansible deployment pipeline stabilization on the Thorgate engineering team.

- Diagnosed and resolved a Python and Ansible version conflict that was blocking automated GitLab CI/CD deployments, restoring reliable release pipelines.
- Integrated external ticketing and payment provider APIs (including Koobin) into the Django REST API and PostgreSQL data model, replacing a multi-redirect booking flow with seat previews and multi-performance booking.
- Contributed to the online intermission pre-order system supporting Estonian bank payments, verified end to end with Playwright and Postman.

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

Same bullets as `src/content/jobs.yml`.

### DevOps & Automation Engineer (Owner) · Toucan Studios OÜ / SG Production OÜ
Jul 2022 to Present · Remote

- Containerized and operate ToucanTutoring (Python/Django REST Framework, PostgreSQL, Redis, React) across separate development and production Docker Compose stacks, replacing manual spreadsheet workflows with automated server-side PDF invoicing and duplicate-session validation.
- Built a GitHub Actions CI pipeline running linting, Django and Vitest test suites, and database migration checks before release, paired with age-encrypted secrets and backups plus tested restore drills.
- Monitored storage and compute capacity on GCP VMs and AWS workloads running background workers, keeping Redis and Celery queues healthy under production load.
- Built self-service Linux CLI and Python/Bash automation tooling so non-infrastructure teams can run routine operational workflows independently.

Skills: Docker Compose · GitHub Actions · Python · Bash · Django · PostgreSQL · Redis · Celery · Google Cloud Platform (GCP) · AWS

### Senior Full-Stack Developer (Part-time Contract) · Thorgate
Mar 2026 to Apr 2026 · Tallinn, Estonia

- Delivered production Python, Django, PostgreSQL, React, and TypeScript features for the Estonian National Opera (opera.ee) ticketing and payments platform.
- Integrated third-party ticketing and payment APIs (including Koobin and Estonian bank payments) and validated end-to-end flows with Playwright and Postman.
- Operated deployments through GitLab CI/CD, Docker, and Ansible, diagnosing and resolving a pipeline-breaking Python and Ansible version conflict to restore automated releases.

Skills: Python · Django · PostgreSQL · GitLab CI/CD · Docker · Ansible · Playwright · TypeScript

### DevOps Engineer · Smartmatic-Cybernetica Centre of Excellence for Internet Voting
Jan 2024 to Aug 2024 · Tartu, Estonia

- Built and maintained GitLab CI/CD pipelines to automate build, test, and deployment workflows across a secure, regulated internet voting platform.
- Automated server configuration and application deployments using Ansible playbooks and Bash scripts.
- Containerized core services with Docker to enforce environment parity between testing and production.
- Managed AWS infrastructure as code with CloudFormation under formal change-control and security review processes.
- Monitored system health with Grafana and traced production incidents to root cause using the ELK Stack.

Skills: GitLab CI/CD · Ansible · Docker · AWS · CloudFormation · Grafana · ELK Stack

### Production Show Technician (In-Game Cinematics) · Blizzard Entertainment
May 2021 to Nov 2021 · Remote

- Provided front-line production engineering support and observability for In-Game Cinematics, monitoring render farm health, node performance, and job telemetry across Tractor and Deadline queues.
- Built Python and Bash tools to automate job triage, failure detection, and queue monitoring, cutting manual triage time and minimizing artist downtime.
- Administered a distributed Linux compute environment across on-premise and cloud infrastructure, optimizing cloud usage to control rendering costs.
- Triaged and escalated pipeline, software, and infrastructure incidents to engineering and IT teams, keeping production supervisors updated on render delivery.

Skills: Python · Bash · Linux · Tractor · Deadline · Log & Incident Triage

### Render Wrangler · Boulder Media
Nov 2019 to Jan 2021 · Dublin, Ireland

- Operated and monitored a 200+ node Linux render farm handling CPU and GPU rendering workloads (including Redshift) across on-premise infrastructure, AWS, and Google Cloud (GCP).
- Prioritized batch render queues, allocated CPU and GPU node pools, and monitored compute and storage performance to meet daily studio deadlines.
- Wrote Python and Bash scripts to automate fleet management, job scheduling, log and error triage, and operational reporting.
- Managed hybrid cloud burst capacity during peak production to balance throughput against cloud rendering spend.

Skills: Linux · Python · Bash · AWS · Google Cloud Platform (GCP)

### Assistant Technical Director · Walt Disney Animation Studios
Jul 2019 to Aug 2019 · Burbank, CA

- Developed and maintained Python and Bash scripts to automate shot setup and eliminate repetitive pipeline tasks for production artists.
- Diagnosed and resolved pipeline, tool, and render failures across departments to prevent bottlenecks and keep shots on schedule.
- Supported production data workflows and partnered with Pipeline TDs and engineering teams to validate software updates and resolve technical incidents.

### Pipeline Technical Director · Encore
Dec 2018 to Feb 2019 · Burbank, CA

- Built, tested, and maintained Python and Bash pipeline tools automating asset tracking (ShotGrid, ftrack) and batch job submission to Deadline and Tractor.
- Integrated SQL databases with production-tracking workflows and internal studio tools to improve data consistency across departments.
- Provided front-line technical triage for production staff, debugging pipeline issues, validating tool updates, and escalating complex failures to engineering.

### Render Wrangler · FuseFX
Aug 2018 to Dec 2018 · Los Angeles, CA

- Monitored and managed batch render queues for CPU and GPU workloads (Redshift), diagnosing failed jobs and optimizing resource allocation to meet delivery deadlines.
- Automated compute monitoring, log triage, and job coordination with custom Python and Bash scripts.
- Managed hybrid rendering workloads across AWS, Google Cloud (GCP), and on-premise Linux hardware, balancing turnaround time against cloud spend.

### Render Wrangler · CoSA VFX
Dec 2016 to Aug 2018 · Los Angeles, CA

- Administered Linux compute nodes and monitored batch render queues for CPU and GPU rendering (Redshift) across on-premise, AWS, and Google Cloud (GCP) environments.
- Built Python and Bash automation tools for node health monitoring, queue management, and failure escalation.
- Controlled job priority, CPU and GPU resource allocation, and incident triage to keep the render farm healthy and minimize artist downtime.

### Pipeline, Editing and Production Support Roles · Various Studios
2007 to 2016 · Los Angeles, CA and Remote

- Administered Linux systems supporting production and batch pipeline workflows, and wrote early Python and Bash automation tools.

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

## Languages

English (Native or bilingual) · Telugu (Native or bilingual) · Estonian (Elementary)
