// Zod schemas for content that lives in YAML files.
// Each schema checks the data when it loads (strictObject also rejects
// unknown or misspelled keys), and its TypeScript type is
// derived from it with z.infer, so the check and the type can never disagree.
// Uses zod/mini, Zod's small build for browser bundles: same checks, but
// helpers are functions (z.optional(x)) instead of methods (x.optional()).
// Docs: https://zod.dev/packages/mini

import { z } from 'zod/mini'
import estoniaOperaLogo from '../assets/logos/estonia-national-opera.svg'
import pycon400 from '../assets/photos/pycon-400.webp'
import pycon800 from '../assets/photos/pycon-800.webp'

export const LinkSchema = z.strictObject({
  label: z.string(),
  href: z.string(),
})
export type Link = z.infer<typeof LinkSchema>

export const VideoSchema = z.strictObject({
  /** The ID at the end of the YouTube URL: youtu.be/PWiBo8uNvcA gives "PWiBo8uNvcA". */
  youtubeId: z.string(),
  /** Describes the video for screen readers. */
  title: z.string(),
})
export type Video = z.infer<typeof VideoSchema>

// YAML can't import image files, so it names a logo by key and this map
// supplies the real import. Vite then fingerprints and bundles the file.
const LogoFileSchema = z.enum(['estonia-national-opera'])
const logoFiles: Record<z.infer<typeof LogoFileSchema>, string> = {
  'estonia-national-opera': estoniaOperaLogo,
}

export const LogoSchema = z.pipe(
  z.strictObject({
    /** Key into logoFiles above. */
    file: LogoFileSchema,
    /** Who the logo belongs to, for screen readers. */
    alt: z.string(),
    width: z.number(),
    height: z.number(),
  }),
  // Swap the key for the image URL, so components get { src, alt, width, height }.
  z.transform(({ file, ...rest }) => ({ src: logoFiles[file], ...rest })),
)
export type Logo = z.infer<typeof LogoSchema>

export const ProjectSchema = z.strictObject({
  /** Used in URLs and as a React key, e.g. "toucan-tutoring". */
  slug: z.string(),
  name: z.string(),
  summary: z.string(),
  /** What I did on the project. */
  role: z.string(),
  stack: z.array(z.string()),
  highlights: z.array(z.string()),
  links: z.array(LinkSchema),
  /** Optional demo video, shown under the summary. */
  video: z.optional(VideoSchema),
  /** Optional client logo, shown above the project name. */
  logo: z.optional(LogoSchema),
})
export type Project = z.infer<typeof ProjectSchema>

export const SkillGroupSchema = z.strictObject({
  name: z.string(),
  items: z.array(z.string()),
})
export type SkillGroup = z.infer<typeof SkillGroupSchema>

/** One file of a responsive photo, with its width in pixels. */
export type PhotoSource = { src: string; width: number }

// Same trick as logos: YAML names a photo by key, and this map supplies the
// imported files in every size, smallest first. All files must be square.
const PhotoFileSchema = z.enum(['pycon'])
const photoFiles: Record<z.infer<typeof PhotoFileSchema>, PhotoSource[]> = {
  pycon: [
    { src: pycon400, width: 400 },
    { src: pycon800, width: 800 },
  ],
}

export const PhotoSchema = z.pipe(
  z.strictObject({
    /** Key into photoFiles above. */
    file: PhotoFileSchema,
    /** Read by screen readers, and shown if the image fails to load. */
    alt: z.string(),
  }),
  // Swap the key for the files, so components get { sources, alt }.
  z.transform(({ file, alt }) => ({ sources: photoFiles[file], alt })),
)
export type Photo = z.infer<typeof PhotoSchema>

export const ProfileSchema = z.strictObject({
  name: z.string(),
  title: z.string(),
  /** Shown next to the name at the top of the home page. */
  photo: PhotoSchema,
  location: z.string(),
  email: z.string(),
  github: LinkSchema,
  /** Optional: the LinkedIn icon only appears when this is set. */
  linkedin: z.optional(LinkSchema),
  /** Film and games credits. */
  imdb: LinkSchema,
  workAuthorization: z.string(),
  /** Short line for the home page hero. */
  tagline: z.string(),
  /** One string per paragraph. */
  summary: z.array(z.string()),
  skills: z.array(SkillGroupSchema),
  /** File name of the resume PDF inside public/. */
  resumeFile: z.string(),
})
export type Profile = z.infer<typeof ProfileSchema>

export const TalkSchema = z.strictObject({
  title: z.string(),
  event: z.string(),
  year: z.number(),
  video: VideoSchema,
  /** Optional one or two sentences about what the talk covers. */
  summary: z.optional(z.string()),
})
export type Talk = z.infer<typeof TalkSchema>

/** Icons a service card can show. Each must also exist in the Icon component. */
export const ServiceIconSchema = z.enum(['table', 'code', 'pipeline', 'zap'])
export type ServiceIcon = z.infer<typeof ServiceIconSchema>

/** A link to work on this site that proves a service, e.g. a project. */
export const ServiceProofSchema = z.strictObject({
  label: z.string(),
  /** A path on this site, e.g. "/projects#opera-ee". */
  to: z.string(),
})
export type ServiceProof = z.infer<typeof ServiceProofSchema>

export const ServiceSchema = z.strictObject({
  title: z.string(),
  icon: ServiceIconSchema,
  description: z.string(),
  deliverables: z.array(z.string()),
  proof: z.array(ServiceProofSchema),
})
export type Service = z.infer<typeof ServiceSchema>

/** "software" roles are shown first; "studio" roles are the earlier career. */
export const JobCategorySchema = z.enum(['software', 'studio', 'other'])
export type JobCategory = z.infer<typeof JobCategorySchema>

export const JobSchema = z.strictObject({
  role: z.string(),
  company: z.string(),
  location: z.string(),
  /** Display text, e.g. "Jul 2022". */
  start: z.string(),
  /** Leave out for a current role. Shown as "Present". */
  end: z.optional(z.string()),
  category: JobCategorySchema,
  highlights: z.array(z.string()),
})
export type Job = z.infer<typeof JobSchema>

export const EducationSchema = z.strictObject({
  school: z.string(),
  credential: z.string(),
  years: z.string(),
  /** Still studying: shown with a filled "current" dot on the timeline. */
  inProgress: z.optional(z.boolean()),
})
export type Education = z.infer<typeof EducationSchema>

/** Bento tile footprint on wide screens: 2x2, 2x1 or 1x1 grid cells. */
export const GlanceSizeSchema = z.enum(['large', 'wide', 'small'])
export type GlanceSize = z.infer<typeof GlanceSizeSchema>

/** Tile colours: page surface, dark (inverted) or brand green. */
export const GlanceToneSchema = z.enum(['plain', 'inverse', 'accent'])
export type GlanceTone = z.infer<typeof GlanceToneSchema>

/** One fact in the home page "At a glance" bento grid. */
export const GlanceTileSchema = z.strictObject({
  /** The big number or phrase, e.g. "15 years". */
  value: z.string(),
  /** What the value means, e.g. "in animation, VFX and games". */
  label: z.string(),
  /** Optional smaller line under the label. */
  detail: z.optional(z.string()),
  size: GlanceSizeSchema,
  tone: z.optional(GlanceToneSchema),
  /** Optional path on this site; the whole tile becomes a link. */
  to: z.optional(z.string()),
})
export type GlanceTile = z.infer<typeof GlanceTileSchema>
