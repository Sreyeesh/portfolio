import { describe, expect, it } from 'vitest'
import type { Job } from '../content/types'
import { careerEras, eraLength, yearOf } from './career'

// A small fake job, so tests don't depend on the real resume data.
function job(overrides: Partial<Job>): Job {
  return {
    role: 'Role',
    company: 'Company',
    location: 'Remote',
    start: '2020',
    category: 'software',
    highlights: [],
    ...overrides,
  }
}

describe('yearOf', () => {
  it('reads the year from "Mon YYYY" and "YYYY"', () => {
    expect(yearOf('Jul 2022')).toBe(2022)
    expect(yearOf('2007')).toBe(2007)
  })
})

describe('careerEras', () => {
  it('groups jobs into eras, oldest first', () => {
    const jobs = [
      job({ category: 'software', start: 'Jul 2022' }),
      job({ category: 'studio', start: '2007', end: '2016' }),
      job({ category: 'studio', start: 'May 2021', end: 'Nov 2021' }),
    ]

    expect(careerEras(jobs, 2026)).toEqual([
      { category: 'studio', label: 'Animation, VFX and games', startYear: 2007, endYear: 2021, current: false },
      { category: 'software', label: 'Software and DevOps', startYear: 2022, endYear: 2026, current: true },
    ])
  })

  it('leaves out "other" jobs and empty eras', () => {
    const eras = careerEras([job({ category: 'other' }), job({ category: 'software' })], 2026)
    expect(eras.map((era) => era.category)).toEqual(['software'])
  })
})

describe('eraLength', () => {
  it('counts both the first and last year', () => {
    const [studio] = careerEras([job({ category: 'studio', start: '2007', end: '2021' })], 2026)
    expect(eraLength(studio)).toBe(15)
  })
})
