// Zod schemas for content that lives in YAML files.
// Each schema checks the data when it loads, and its TypeScript type is
// derived from it with z.infer, so the check and the type can never disagree.
// Uses zod/mini, Zod's small build for browser bundles: same checks, but
// helpers are functions (z.optional(x)) instead of methods (x.optional()).
// Docs: https://zod.dev/packages/mini

import { z } from 'zod/mini'
import estoniaOperaLogo from '../assets/logos/estonia-national-opera.svg'

export const LinkSchema = z.object({
  label: z.string(),
  href: z.string(),
})
export type Link = z.infer<typeof LinkSchema>

export const VideoSchema = z.object({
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
  z.object({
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

export const ProjectSchema = z.object({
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
