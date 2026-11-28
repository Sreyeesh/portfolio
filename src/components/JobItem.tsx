import type { Job } from '../content/types'

type JobItemProps = {
  job: Job
}

export function JobItem({ job }: JobItemProps) {
  const { role, company, location, start, end, highlights } = job
  // `end` is optional in the Job type. `??` uses "Present" when it is missing.
  const period = `${start} – ${end ?? 'Present'}`

  return (
    <li className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-8">
      <p className="text-sm text-muted tabular-nums sm:pt-1">{period}</p>
      <div className="max-w-[38rem]">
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
      </div>
    </li>
  )
}
