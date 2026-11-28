// Title and description for every page. Used twice:
// - by each page at runtime, to set the browser tab title (useDocumentMeta)
// - by vite.config.ts at build time, to write them into each page's HTML file,
//   because link previews (LinkedIn, Slack) don't run JavaScript.
// Keep this file free of imports so the build config can load it.

export type PageMeta = {
  path: string
  title: string
  description: string
}

export const pages = {
  home: {
    path: '/',
    title: 'Sreyeesh Garimella | Full-Stack Developer',
    description:
      'Full-stack developer building web apps with Python/Django and React/TypeScript. 15 years of pipeline tooling in film and games. Available for full-time roles and freelance work.',
  },
  projects: {
    path: '/projects',
    title: 'Projects | Sreyeesh Garimella',
    description:
      'Production web apps by Sreyeesh Garimella: ToucanTutoring, opera.ee and this portfolio, built with Django, React and TypeScript.',
  },
  services: {
    path: '/services',
    title: 'Freelance services | Sreyeesh Garimella',
    description:
      'Freelance full-stack development: Django and React web apps, replacing spreadsheets with apps, CI/CD and deployment, and Python automation.',
  },
  experience: {
    path: '/experience',
    title: 'Experience | Sreyeesh Garimella',
    description:
      'Work history of Sreyeesh Garimella: full-stack and DevOps roles, plus 15 years of pipeline tooling at Blizzard, Disney Animation and other studios.',
  },
  contact: {
    path: '/contact',
    title: 'Contact | Sreyeesh Garimella',
    description: 'Contact Sreyeesh Garimella about full-time full-stack roles or freelance projects.',
  },
  notFound: {
    path: '/404',
    title: 'Page not found | Sreyeesh Garimella',
    description: 'This page does not exist.',
  },
} satisfies Record<string, PageMeta>
