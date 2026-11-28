import { buttonStyles } from '../components/buttonStyles'
import { JobItem } from '../components/JobItem'
import { Page } from '../components/Page'
import { education, jobs } from '../content/site'
import type { JobCategory } from '../content/types'
import { resumeUrl } from '../lib/links'

// Section order and headings. `Record<JobCategory, string>` means TypeScript
// makes sure every category has a heading, so none can be forgotten.
const sectionHeadings: Record<JobCategory, string> = {
  software: 'Software and DevOps',
  studio: 'Earlier career: Animation, VFX and Games',
  other: 'Other experience',
}
const sectionOrder: JobCategory[] = ['software', 'studio', 'other']

export function ExperiencePage() {
  return (
    <Page
      title="Experience | Sreyeesh Garimella"
      description="Work history of Sreyeesh Garimella: full-stack and DevOps roles, plus 15 years of pipeline tooling at Blizzard, Disney Animation and other studios."
      heading="Experience"
      intro="Full-stack and DevOps work today, built on 15 years of writing pipeline tools in animation, VFX and games."
    >
      <a href={resumeUrl} download className={buttonStyles('primary')}>
        Download resume (PDF)
      </a>

      {sectionOrder.map((category) => {
        const categoryJobs = jobs.filter((job) => job.category === category)
        if (categoryJobs.length === 0) return null

        return (
          <section key={category} aria-labelledby={`${category}-heading`} className="mt-14">
            <h2 id={`${category}-heading`} className="text-2xl font-semibold text-gray-900">
              {sectionHeadings[category]}
            </h2>
            <ol className="mt-6 space-y-8">
              {categoryJobs.map((job) => (
                <JobItem key={`${job.company}-${job.start}`} job={job} />
              ))}
            </ol>
          </section>
        )
      })}

      <section aria-labelledby="education-heading" className="mt-14">
        <h2 id="education-heading" className="text-2xl font-semibold text-gray-900">
          Education and training
        </h2>
        <ul className="mt-6 space-y-4">
          {education.map((item) => (
            <li key={item.school}>
              <h3 className="font-semibold text-gray-900">{item.school}</h3>
              <p className="text-gray-700">
                {item.credential} · {item.years}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}
