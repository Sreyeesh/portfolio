import { buttonStyles } from '../components/buttonStyles'
import { JobItem } from '../components/JobItem'
import { Page } from '../components/Page'
import { Section } from '../components/Section'
import { education, jobs, profile } from '../content/site'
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
      <div className="pb-14">
        <a href={resumeUrl} download className={buttonStyles('primary')}>
          Download resume (PDF)
        </a>
      </div>

      {sectionOrder.map((category) => {
        const categoryJobs = jobs.filter((job) => job.category === category)
        if (categoryJobs.length === 0) return null

        return (
          <Section
            key={category}
            id={category}
            title={sectionHeadings[category]}
            variant="stacked"
          >
            {category === 'studio' && (
              <p className="-mt-2 mb-8">
                <a href={profile.imdb.href} className="text-link">
                  {profile.imdb.label}
                </a>
              </p>
            )}
            <ol className="space-y-10">
              {categoryJobs.map((job) => (
                <JobItem key={`${job.company}-${job.start}`} job={job} />
              ))}
            </ol>
          </Section>
        )
      })}

      <Section id="education" title="Education and training" variant="stacked">
        <ul className="space-y-5">
          {education.map((item) => (
            <li key={item.school} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <p className="text-sm text-muted sm:pt-1">{item.years}</p>
              <div>
                <h3 className="font-bold">{item.school}</h3>
                <p>{item.credential}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  )
}
