import { Page } from '../components/Page'
import { pages } from '../content/pages'
import { ProjectEntry } from '../components/ProjectEntry'
import { projects } from '../content/projects'

export function ProjectsPage() {
  return (
    <Page
      meta={pages.projects}
      heading="Projects"
      intro="Production engineering and automation work, from containerized services and cloud infrastructure tooling to CI/CD pipelines and ticketing integrations."
    >
      {projects.map((project) => (
        <ProjectEntry key={project.slug} project={project} />
      ))}
    </Page>
  )
}
