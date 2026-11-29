import { Page } from '../components/Page'
import { pages } from '../content/pages'
import { ProjectEntry } from '../components/ProjectEntry'
import { projects } from '../content/projects'

export function ProjectsPage() {
  return (
    <Page
      meta={pages.projects}
      heading="Projects"
      intro="Production work, from a work management tool I built and run myself to features on a national opera's ticketing platform."
    >
      {projects.map((project) => (
        <ProjectEntry key={project.slug} project={project} />
      ))}
    </Page>
  )
}
