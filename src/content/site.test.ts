import { describe, expect, it } from 'vitest'
import { yearOf } from '../lib/career'
import { projects } from './projects'
import { education, glance, jobs, profile, services, talks } from './site'

describe('site content', () => {
  it('has no em dashes anywhere', () => {
    const allText = JSON.stringify({ profile, projects, services, jobs, education, talks, glance })
    expect(allText).not.toContain('—')
  })

  it('has a unique slug for every project', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('has a readable year in every job date', () => {
    for (const job of jobs) {
      expect(yearOf(job.start), `${job.company} start`).not.toBeNaN()
      if (job.end) expect(yearOf(job.end), `${job.company} end`).not.toBeNaN()
    }
  })
})
