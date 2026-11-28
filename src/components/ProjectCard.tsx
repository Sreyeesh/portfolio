import type { Project } from '../content/types'
import { TagList } from './TagList'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { slug, name, summary, role, stack, highlights, links } = project

  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="scroll-mt-6 rounded-lg border border-gray-200 p-6"
    >
      <h2 id={`${slug}-title`} className="text-2xl font-semibold text-gray-900">
        {name}
      </h2>
      <p className="mt-2 text-gray-700">{summary}</p>
      <p className="mt-2 text-sm font-medium text-gray-900">{role}</p>

      <h3 className="mt-6 font-semibold text-gray-900">Highlights</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <div className="mt-6">
        <TagList items={stack} label={`${name} tech stack`} />
      </div>

      {links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-medium text-teal-800 underline underline-offset-4 hover:text-teal-900"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
