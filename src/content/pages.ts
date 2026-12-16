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
    title: 'Sreyeesh Garimella | DevOps & Infrastructure Engineer',
    description:
      'DevOps & Infrastructure Engineer: Linux, AWS, GCP, CI/CD, Ansible, Python. 10 years running Linux compute at production scale across cloud and VFX.',
  },
  projects: {
    path: '/projects',
    title: 'Projects | Sreyeesh Garimella',
    description:
      'DevOps and infrastructure engineering work by Sreyeesh Garimella: ToucanTutoring, cloud and VFX pipeline automation, opera.ee and this portfolio.',
  },
  experience: {
    path: '/experience',
    title: 'Experience | Sreyeesh Garimella',
    description:
      'Work history of Sreyeesh Garimella, DevOps & Infrastructure Engineer: 10 years running Linux compute across regulated platforms, web apps and VFX.',
  },
  contact: {
    path: '/contact',
    title: 'Contact | Sreyeesh Garimella',
    description:
      'Contact Sreyeesh Garimella for DevOps & Infrastructure Engineer roles (US Remote / Hybrid) and infrastructure/automation consulting.',
  },
  notFound: {
    path: '/404',
    title: 'Page not found | Sreyeesh Garimella',
    description: 'This page does not exist.',
  },
} satisfies Record<string, PageMeta>
