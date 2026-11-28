import type { Job, JobCategory } from '../content/types'

/** The categories shown on the timeline. `Exclude` removes 'other' from the union. */
export type EraCategory = Exclude<JobCategory, 'other'>

export type Era = {
  category: EraCategory
  label: string
  startYear: number
  /** Last year in the era, inclusive. */
  endYear: number
  /** True if a job in this era has no end date. */
  current: boolean
}

const eraLabels: Record<EraCategory, string> = {
  studio: 'Animation, VFX and games',
  software: 'Software and DevOps',
}

const eraOrder: EraCategory[] = ['studio', 'software']

/** "Jul 2022" gives 2022, "2007" gives 2007. */
export function yearOf(date: string): number {
  return Number(date.slice(-4))
}

/** Number of calendar years an era covers, counting both ends. */
export function eraLength(era: Era): number {
  return era.endYear - era.startYear + 1
}

/** Groups jobs into eras for the career timeline, oldest first. */
export function careerEras(jobs: Job[], currentYear: number): Era[] {
  return eraOrder.flatMap((category) => {
    const eraJobs = jobs.filter((job) => job.category === category)
    if (eraJobs.length === 0) return []

    const current = eraJobs.some((job) => job.end === undefined)
    const startYear = Math.min(...eraJobs.map((job) => yearOf(job.start)))
    const endYear = current
      ? currentYear
      : Math.max(...eraJobs.map((job) => yearOf(job.end ?? job.start)))

    return [{ category, label: eraLabels[category], startYear, endYear, current }]
  })
}
