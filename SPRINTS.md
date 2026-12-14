# Sprints

How work on sreyeeshgarimella.com is planned, built and shipped.

- **Backlog and board:** [toucan.ee project board](https://github.com/users/Sreyeesh/projects/43)
- **Issues:** [github.com/Sreyeesh/portfolio/issues](https://github.com/Sreyeesh/portfolio/issues)
- **Sprints:** [milestones](https://github.com/Sreyeesh/portfolio/milestones)

## Sprint rhythm

Sprints are one week long and run Monday to Friday. Sprint 1 was the only two-week sprint.

| Sprint | Dates | Planning | Review and retro |
|---|---|---|---|
| Sprint 1 | Nov 30 to Dec 11, 2026 (two weeks) | Mon Nov 30 | Fri Dec 11 |
| Sprint 2 | Dec 14 to Dec 18, 2026 | Mon Dec 14 | Fri Dec 18 |
| Sprint 3 | Dec 21 to Dec 25, 2026 (light, holidays) | Mon Dec 21 | Thu Dec 24 |

Each sprint is a GitHub milestone. Its description holds the dates and the sprint goal.

### Capacity

About **2 to 4 hours per sprint** (one week) next to a full-time job. Plan to the middle of that range and leave room for life.

### Sprint planning (Monday, about 20 minutes)

1. Review the Backlog column, top first. The backlog is kept in priority order.
2. Pick issues up to capacity, using the size labels below.
3. Give each picked issue the sprint milestone and move it to **Sprint** on the board.
4. Write a one-line sprint goal in the milestone description.
5. Post the sprint start update to `#toucan-site` (see Slack below).

### Review and retro (Friday, about 15 minutes)

1. Check what is in **Done**. Close finished issues and the milestone.
2. Anything unfinished moves to the next sprint's milestone (or back to Backlog).
3. Retro: one thing that went well, one thing to change next sprint.
4. Post the sprint end update to `#toucan-site`.

## Sizes

Sizes are **my hours** (writing code, reviewing, writing content, testing), not calendar time.

| Label | My time |
|---|---|
| `size: S` | Up to 2 hours |
| `size: M` | 2 to 5 hours |
| `size: L` | 5 to 10 hours. Bigger than a one-week sprint: always split it first. |

## Who writes the code

I am a self-taught developer and want to learn properly while using AI. Each issue says who builds it:

| Label | Who | How |
|---|---|---|
| `learn` | **Me**, in Neovim (LazyVim) | Claude explains the concept first, I write the code, then ask for a review (`git diff`). After two hints Claude may show the solution and explain it line by line. I run git, `gh` and Docker commands myself. Each issue lists one Neovim (LazyVim) skill and one Linux/CLI skill to practice. |
| `ai-build` | **Claude** | Claude builds it on a feature branch, then walks me through what changed and why. I review and approve. Claude shows each command it runs with a short explanation. |

Issues with neither label are content or testing work that only I can do (writing, resume, manual accessibility checks).

Type labels: `feature`, `content`, `bug`, `chore`. Ideas added during review carry `suggestion`.

## The board

| Column | Meaning | Moves here when |
|---|---|---|
| **Backlog** | Not planned yet | Issue is created |
| **Sprint** | Planned for this sprint | Picked at sprint planning |
| **In Progress** | Being worked on | Work starts (only 1 or 2 at a time) |
| **Review** | Pull request open | PR from the feature branch into `dev` is opened |
| **Done** | Live on sreyeeshgarimella.com | PR is merged and the deploy succeeded |

## Branches and releases

Feature branches off `dev`, a simplified version of [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) with `dev` as the integration branch:

```
feat/hero-photo ──PR──▶ dev ──PR──▶ main ──▶ sreyeeshgarimella.com
```

- Never commit directly to `dev` or `main`. `main` is what is live on sreyeeshgarimella.com.
- One short branch per issue, made from an up-to-date `dev`, named by type: `feat/…`, `fix/…`, `content/…`, `chore/…` (e.g. `feat/hero-photo`).
  ```
  git switch dev && git pull
  git switch -c feat/hero-photo
  ```
- When the issue is done: push the branch and open a pull request into `dev`. CI runs lint, tests, build and Lighthouse on it. Merge, then delete the branch.
- To ship: open a pull request from `dev` to `main`.
- Merging to `main` deploys to GitHub Pages automatically.
- If a deploy fails for GitHub-side reasons, start a fresh run: `gh workflow run ci.yml --ref main`.

## Slack

| Channel | What goes there | Who posts |
|---|---|---|
| `#toucan-site` | Sprint start and sprint end updates | Claude, only after I approve each message |
| `#dev-alerts` | CI results (`workflows`) | GitHub app, automatic |
| `#dev-releases` | Commits on `main` (each deploy) | GitHub app, automatic |

- **Sprint start:** sprint goal, dates, the issues in the sprint, link to the board.
- **Sprint end:** what was finished, what carries over, one retro line.
- **Mid-sprint:** only when I ask, or when something is blocked.
- Posts are short, with links to issues and the board. No em dashes.

GitHub app setup for this repo (run in each channel, while signed in with `/github signin`):

```
# #dev-alerts
/github subscribe Sreyeesh/portfolio
/github unsubscribe Sreyeesh/portfolio issues pulls commits releases deployments
/github subscribe Sreyeesh/portfolio workflows

# #dev-releases
/github subscribe Sreyeesh/portfolio
/github unsubscribe Sreyeesh/portfolio issues pulls deployments
/github subscribe Sreyeesh/portfolio commits:main
```
