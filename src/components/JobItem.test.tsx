import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Job } from '../content/types'
import { JobItem } from './JobItem'

const baseJob: Job = {
  role: 'Developer',
  company: 'Acme',
  location: 'Remote',
  start: 'Jul 2022',
  category: 'software',
  highlights: ['Shipped things'],
}

// JobItem renders an <li>, so wrap it in a list like the real page does.
function renderJob(job: Job) {
  return render(
    <ol>
      <JobItem job={job} />
    </ol>,
  )
}

describe('JobItem', () => {
  it('shows "Present" when the job has no end date', () => {
    renderJob(baseJob)
    expect(screen.getByText('Jul 2022 – Present')).toBeInTheDocument()
  })

  it('shows the end date when there is one', () => {
    renderJob({ ...baseJob, end: 'Apr 2026' })
    expect(screen.getByText('Jul 2022 – Apr 2026')).toBeInTheDocument()
  })
})
