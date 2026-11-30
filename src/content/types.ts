// Shapes of all site content. Pages import these types so TypeScript can
// catch a missing or misspelled field before the site is built.
// Content that lives in YAML has its types in schema.ts instead.

import type { Link, Video } from './schema'

export type { Link, Video }

export type SkillGroup = {
  name: string
  items: string[]
}

export type Profile = {
  name: string
  title: string
  location: string
  email: string
  github: Link
  /** Optional: the LinkedIn icon only appears when this is set. */
  linkedin?: Link
  /** Film and games credits. */
  imdb: Link
  workAuthorization: string
  /** Short line for the home page hero. */
  tagline: string
  /** One string per paragraph. */
  summary: string[]
  skills: SkillGroup[]
  /** Path of the resume PDF inside public/. */
  resumeFile: string
}

/** "software" roles are shown first; "studio" roles are the earlier career. */
export type JobCategory = 'software' | 'studio' | 'other'

export type Job = {
  role: string
  company: string
  location: string
  /** Display text, e.g. "Jul 2022". */
  start: string
  /** Leave out for a current role. Shown as "Present". */
  end?: string
  category: JobCategory
  highlights: string[]
}

export type Talk = {
  title: string
  event: string
  year: number
  video: Video
  /** Optional one or two sentences about what the talk covers. */
  summary?: string
}

/** Icons a service card can show. Each must also exist in the Icon component. */
export type ServiceIcon = 'table' | 'code' | 'pipeline' | 'zap'

/** A link to work on this site that proves a service, e.g. a project. */
export type ServiceProof = {
  label: string
  /** A path on this site, e.g. "/projects#opera-ee". */
  to: string
}

export type Service = {
  title: string
  icon: ServiceIcon
  description: string
  deliverables: string[]
  proof: ServiceProof[]
}

export type Education = {
  school: string
  credential: string
  years: string
  /** Still studying: shown with a filled "current" dot on the timeline. */
  inProgress?: boolean
}
