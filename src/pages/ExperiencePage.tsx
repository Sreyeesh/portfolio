import { buttonStyles } from '../components/buttonStyles'
import { JobItem } from '../components/JobItem'
import { Page } from '../components/Page'
import { pages } from '../content/pages'
import { Section } from '../components/Section'
import { TimelineItem } from '../components/TimelineItem'
import { education, jobs, profile } from '../content/site'
import type { JobCategory } from '../content/types'
import { resumeUrl } from '../lib/links'

// Section order and headings. `Record<JobCategory, string>` means TypeScript
// makes sure every category has a heading, so none can be forgotten.
const sectionHeadings: Record<JobCategory, string> = {
  software: 'DevOps and Production Engineering',
  studio: 'Production Engineering: Animation, VFX and Games',
  other: 'Other experience',
}
const sectionOrder: JobCategory[] = ['software', 'studio', 'other']

export function ExperiencePage() {
  return (
    <Page
      meta={pages.experience}
      heading="Experience"
      intro="DevOps and Production Engineer with 15+ years keeping Linux systems, cloud environments (AWS and GCP), batch/compute workflows, and CI/CD pipelines reliable under hard production deadlines."
    >
      <div className="pb-20 sm:pb-28">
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
        <ol className="space-y-10">
          {education.map((item) => (
            <TimelineItem key={item.school} period={item.years} current={item.inProgress}>
              <h3 className="text-lg font-bold">{item.school}</h3>
              <p>{item.credential}</p>
            </TimelineItem>
          ))}
        </ol>
      </Section>
    </Page>
  )
}
