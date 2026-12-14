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
    title: 'Sreyeesh Garimella | DevOps & Production Support Engineer',
    description:
      'DevOps and production support engineer: Python, Linux, AWS, Docker, GitLab CI. 15 years supporting production in film and games at Blizzard and Disney.',
  },
  projects: {
    path: '/projects',
    title: 'Projects | Sreyeesh Garimella',
    description:
      'Production work by Sreyeesh Garimella: opera.ee ticketing and payment integrations, ToucanTutoring and this site, shipped with Docker and CI/CD.',
  },
  experience: {
    path: '/experience',
    title: 'Experience | Sreyeesh Garimella',
    description:
      'Work history of Sreyeesh Garimella: DevOps, production support and backend Python, built on 15 years of render farm and pipeline work at Blizzard, Disney Animation and other studios.',
  },
  contact: {
    path: '/contact',
    title: 'Contact | Sreyeesh Garimella',
    description: 'Contact Sreyeesh Garimella about full-time DevOps, production support or backend Python roles.',
  },
  notFound: {
    path: '/404',
    title: 'Page not found | Sreyeesh Garimella',
    description: 'This page does not exist.',
  },
} satisfies Record<string, PageMeta>
