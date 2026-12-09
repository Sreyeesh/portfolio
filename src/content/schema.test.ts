import { describe, expect, it } from 'vitest'
import { projects } from './projects'
import { profile } from './profile'
import { ProfileSchema, ProjectSchema } from './schema'

const validProject = {
  slug: 'demo',
  name: 'Demo',
  summary: 'A demo project.',
  role: 'Built it.',
  stack: ['TypeScript'],
  highlights: ['Did a thing.'],
  links: [],
}

describe('ProjectSchema', () => {
  it('accepts a valid project', () => {
    expect(ProjectSchema.safeParse(validProject).success).toBe(true)
  })

  it('rejects a project with a missing field', () => {
    const result = ProjectSchema.safeParse({ ...validProject, summary: undefined })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toEqual(['summary'])
  })

  it('rejects an unknown logo key', () => {
    const result = ProjectSchema.safeParse({
      ...validProject,
      logo: { file: 'no-such-logo', alt: 'X', width: 10, height: 10 },
    })
    expect(result.success).toBe(false)
  })

  it('turns a logo key into an image URL', () => {
    const opera = projects.find((project) => project.slug === 'opera-ee')
    expect(opera?.logo?.src).toMatch(/estonia-national-opera/)
  })
})

describe('ProfileSchema', () => {
  // Fed back through the schema, so rebuild the photo as YAML writes it.
  const yamlProfile = { ...profile, photo: { file: 'pycon', alt: profile.photo.alt } }

  it('accepts the real profile', () => {
    expect(ProfileSchema.safeParse(yamlProfile).success).toBe(true)
  })

  it('rejects a misspelled key instead of silently dropping it', () => {
    const { linkedin, ...rest } = yamlProfile
    const result = ProfileSchema.safeParse({ ...rest, 'Linkedin Profile': linkedin })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].code).toBe('unrecognized_keys')
  })
})
