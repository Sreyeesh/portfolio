# Applying for a job: checklist

Use this every time I apply. Target since 2026-12-13: DevOps, Production Support and Backend Python roles.
Originally based on 8 real US full-stack postings read in December 2026
(Climate Finance Solutions, Ergometrics, SimX, Simple Thread, NopSec, Aventurine, Ten Mile Square,
Coastal Software). Rule: only things I actually did. Reword and reorder facts; never invent them.

## Three filters every application goes through

1. **ATS (software).** Reads the file and matches keywords against the posting.
2. **Recruiter (6 to 30 seconds).** Checks title, recent role, stack keywords, dates, location, work authorization.
3. **Hiring manager.** Looks for proof: shipped to production, ownership, tests and code review, working in an existing codebase, AI used with judgment, clear communication.

## Before applying

- [ ] Read the posting twice. Copy its exact skill names (e.g. "PostgreSQL", "REST APIs", "CI/CD").
- [ ] Check knockout requirements: location or states allowed, work authorization, years of experience, clearance.
- [ ] Do my real skills cover the **required** list? "Nice to have" gaps are fine; say nothing false about them.

## Tailor the resume (in `docs/resume/resume.html`, then `bash docs/resume/build.sh`)

- [ ] Title line matches the role ("DevOps Engineer", "Production Support Engineer", "Site Reliability Engineer", "Backend Python Developer").
- [ ] Summary's first sentence names the posting's main stack, using their spelling.
- [ ] Skills: put the posting's skills first in each row. Only skills I have used.
- [ ] Reorder bullets so the most relevant proof is first in each role.
- [ ] Dates are accurate. No "Present" on anything that has ended.
- [ ] No em dashes. No mentoring.
- [ ] Save as a text PDF (build.sh does this). Single column, standard headings. Never an image.

## Proof to link

- Portfolio: https://sreyeeshgarimella.com
- ToucanTutoring demo: https://youtu.be/PWiBo8uNvcA
- PyCon Estonia 2025 talk: https://www.youtube.com/watch?v=D588wFHuzZo
- Source code of this site (tested, CI, deployed): https://github.com/Sreyeesh/portfolio

## How my experience maps to what postings ask for

| Posting asks for | My proof |
|---|---|
| Own a production system end to end | ToucanTutoring: designed, built, deployed and run, database to front end |
| Work in an existing codebase | opera.ee at Thorgate |
| REST APIs, integrations | Django REST Framework API; Koobin third-party ticketing integration |
| Tests, code review, CI/CD | Django test runner, Vitest, React Testing Library, Playwright; GitHub Actions and GitLab CI/CD |
| Docker, AWS, infrastructure | Docker Compose; AWS infrastructure as code at Smartmatic-Cybernetica |
| AI tools with judgment | Claude Code daily, reviewing every AI-generated change |
| Explain technical ideas | PyCon Estonia 2025 talk |

## Questions to prepare one-line answers for

- **Years of experience:** software since 2022, plus 15 years writing Python and Bash tools in studios.
- **Short Thorgate contract:** it was a part-time contract, Mar to Apr 2026.
- **No CS degree:** postings say "or equivalent experience"; point to shipped work.
- **Gaps they list (GraphQL, Kubernetes, Lambda):** say honestly I haven't used them in production, and how I'd learn.
