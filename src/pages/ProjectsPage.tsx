import { Page } from '../components/Page'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../content/site'

export function ProjectsPage() {
  return (
    <Page
      title="Projects | Sreyeesh Garimella"
      description="Production web apps by Sreyeesh Garimella: ToucanTutoring, opera.ee and this portfolio, built with Django, React and TypeScript."
      heading="Projects"
      intro="Production work, from a billing app I run end to end to features on a national opera's ticketing platform."
    >
      <div className="space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Page>
  )
}
