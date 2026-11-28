import type { Job } from '../content/types'

type JobItemProps = {
  job: Job
}

export function JobItem({ job }: JobItemProps) {
  const { role, company, location, start, end, highlights } = job
  // `end` is optional in the Job type. `??` uses "Present" when it is missing.
  const period = `${start} – ${end ?? 'Present'}`

  return (
    <li className="border-l-2 border-gray-200 pl-5">
      <h3 className="text-lg font-semibold text-gray-900">{role}</h3>
      <p className="text-gray-800">{company}</p>
      <p className="text-sm text-gray-600">
        {period} · {location}
      </p>
      {highlights.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </li>
  )
}
