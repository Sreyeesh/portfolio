import type { Job } from '../content/types'
import { TimelineItem } from './TimelineItem'

type JobItemProps = {
  job: Job
}

/** One job on the Experience timeline. */
export function JobItem({ job }: JobItemProps) {
  const { role, company, location, start, end, highlights } = job
  // `end` is optional in the Job type. `??` uses "Present" when it is missing.
  const period = `${start} – ${end ?? 'Present'}`

  return (
    <TimelineItem period={period} current={end === undefined}>
      <h3 className="text-lg font-bold">{role}</h3>
      <p>
        {company}, <span className="text-muted">{location}</span>
      </p>
      {highlights.length > 0 && (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-key">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </TimelineItem>
  )
}
