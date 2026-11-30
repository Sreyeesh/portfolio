import type { Project } from '../content/schema'
import { StackTags } from './StackTags'
import { TransitionLink } from './TransitionLink'

type ProjectCardProps = {
  project: Project
}

/**
 * A home page card linking to the project on the Projects page.
 * Uses the "stretched link" pattern: the link wraps only the name, and its
 * ::after layer covers the whole card. The card is clickable everywhere, but
 * screen readers hear a short link name ("ToucanTutoring") instead of the
 * whole card's text.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { slug, name, role, summary, stack } = project

  return (
    <article className="group relative h-full rounded-lg border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-key hover:shadow-lg active:scale-[0.98] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-key-dark">
      <h3 className="flex items-start justify-between gap-4 text-lg font-bold [font-stretch:112%]">
        <TransitionLink
          to={`/projects#${slug}`}
          className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none"
        >
          {name}
        </TransitionLink>
        <span
          aria-hidden="true"
          className="text-key-dark transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </h3>
      <p className="mt-1 text-sm text-muted">{role}</p>
      <p className="mt-3">{summary}</p>
      <StackTags items={stack} label={`${name} tech stack`} max={3} />
    </article>
  )
}
