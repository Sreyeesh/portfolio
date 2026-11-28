// Shapes of all site content. Pages import these types so TypeScript can
// catch a missing or misspelled field before the site is built.

export type Link = {
  label: string
  href: string
}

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

export type Video = {
  /** The ID at the end of the YouTube URL: youtu.be/PWiBo8uNvcA gives "PWiBo8uNvcA". */
  youtubeId: string
  /** Describes the video for screen readers. */
  title: string
}

export type Logo = {
  /** Image URL. Import the file so Vite adds it to the build. */
  src: string
  /** Who the logo belongs to, for screen readers. */
  alt: string
  width: number
  height: number
}

export type Project = {
  /** Used in URLs and as a React key, e.g. "toucan-tutoring". */
  slug: string
  name: string
  summary: string
  /** What I did on the project. */
  role: string
  stack: string[]
  highlights: string[]
  links: Link[]
  /** Optional demo video, shown under the summary. */
  video?: Video
  /** Optional client logo, shown above the project name. */
  logo?: Logo
}

export type Talk = {
  title: string
  event: string
  year: number
  video: Video
  /** Optional one or two sentences about what the talk covers. */
  summary?: string
}

export type Service = {
  title: string
  description: string
  deliverables: string[]
}

export type Education = {
  school: string
  credential: string
  years: string
}
