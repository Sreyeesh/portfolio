import { profile } from '../content/site'

// BASE_URL is "/" locally, or "/portfolio/" if the site is served from a
// GitHub Pages project URL. Vite fills it in from `base` in vite.config.ts.
export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFile}`

/** Builds a mailto: link, optionally with a pre-filled subject line. */
export function mailtoLink(subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ''
  return `mailto:${profile.email}${query}`
}
