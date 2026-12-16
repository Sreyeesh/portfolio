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
    title: 'Sreyeesh Garimella | DevOps & Production Engineer',
    description:
      'DevOps & Production Engineer: Linux, AWS, GCP, Docker, CI/CD, Python. 15+ years keeping cloud, batch compute and studio production systems reliable.',
  },
  projects: {
    path: '/projects',
    title: 'Projects | Sreyeesh Garimella',
    description:
      'Production engineering work by Sreyeesh Garimella: ToucanTutoring, cloud infrastructure automation, opera.ee and this CI-validated portfolio.',
  },
  experience: {
    path: '/experience',
    title: 'Experience | Sreyeesh Garimella',
    description:
      'Work history of Sreyeesh Garimella, DevOps & Production Engineer: cloud, CI/CD, and 15+ years of studio pipeline engineering at Blizzard and Disney.',
  },
  contact: {
    path: '/contact',
    title: 'Contact | Sreyeesh Garimella',
    description:
      'Contact Sreyeesh Garimella about full-time DevOps & Production Engineer roles (US remote or Portland-area hybrid).',
  },
  notFound: {
    path: '/404',
    title: 'Page not found | Sreyeesh Garimella',
    description: 'This page does not exist.',
  },
} satisfies Record<string, PageMeta>
