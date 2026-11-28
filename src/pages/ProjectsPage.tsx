import { Page } from '../components/Page'
import { ProjectEntry } from '../components/ProjectEntry'
import { projects } from '../content/site'

export function ProjectsPage() {
  return (
    <Page
      title="Projects | Sreyeesh Garimella"
      description="Production web apps by Sreyeesh Garimella: ToucanTutoring, opera.ee and this portfolio, built with Django, React and TypeScript."
      heading="Projects"
      intro="Production work, from a work management tool I built and run myself to features on a national opera's ticketing platform."
    >
      {projects.map((project) => (
        <ProjectEntry key={project.slug} project={project} />
      ))}
    </Page>
  )
}
