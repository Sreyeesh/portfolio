import type { Project } from '../content/schema'
import { StackTags } from './StackTags'
import { YouTubeEmbed } from './YouTubeEmbed'

type ProjectEntryProps = {
  project: Project
}

export function ProjectEntry({ project }: ProjectEntryProps) {
  const { slug, name, summary, role, stack, highlights, links, video, logo } = project

  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="scroll-mt-6 border-t border-line pt-12 pb-20 sm:pt-16 sm:pb-28"
    >
      <header data-reveal="" className="mb-4">
        <h2 id={`${slug}-title`} className="text-[clamp(1.875rem,5vw,2.75rem)] leading-tight font-extrabold tracking-tight [font-stretch:112%]">
          {/* With a logo, the logo is the heading. Its alt text is what screen
              readers and search engines get as the heading text. */}
          {logo ? (
            <img
              src={logo.src}
              alt={`${logo.alt} (${name})`}
              width={logo.width}
              height={logo.height}
              // Logos are single-color black; invert them to white on the dark theme.
              className="h-14 w-auto dark:invert"
            />
          ) : (
            name
          )}
        </h2>
        <p className="mt-1 text-muted">{role}</p>
      </header>

      <div data-reveal="1" className="max-w-[44rem]">
        <p className="text-lg">{summary}</p>

        {video && (
          <div className="mt-6">
            <YouTubeEmbed video={video} priority />
          </div>
        )}

        <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-key">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <h3 className="mt-6 font-semibold">Built with</h3>
        <StackTags items={stack} label={`${name} tech stack`} />

        {links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
