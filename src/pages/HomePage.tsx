import { Link } from 'react-router'
import { buttonStyles } from '../components/buttonStyles'
import { CareerTimeline } from '../components/CareerTimeline'
import { Section } from '../components/Section'
import { SkillGroups } from '../components/SkillGroups'
import { YouTubeEmbed } from '../components/YouTubeEmbed'
import { jobs, profile, projects, talks } from '../content/site'
import { careerEras } from '../lib/career'
import { resumeUrl } from '../lib/links'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export function HomePage() {
  useDocumentMeta(
    `${profile.name} | ${profile.title}`,
    'Full-stack developer building web apps with Python/Django and React/TypeScript, shipped with Docker and CI/CD. Available for full-time roles and freelance work.',
  )
  const eras = careerEras(jobs, new Date().getFullYear())

  return (
    <>
      <section aria-labelledby="intro-heading" className="pb-16 sm:pb-20">
        <h1
          id="intro-heading"
          className="text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight [font-stretch:125%]"
        >
          {profile.name.split(' ').map((word) => (
            // The trailing space keeps the words apart for screen readers and
            // search engines; `block` puts each word on its own line visually.
            <span key={word} className="block">
              {word}{' '}
            </span>
          ))}
        </h1>
        <p className="mt-6 text-2xl font-semibold [font-stretch:112%]">{profile.title}</p>
        <p className="mt-3 max-w-[38rem] text-lg text-muted">{profile.tagline}</p>

        <div className="mt-10 max-w-[44rem]">
          <CareerTimeline eras={eras} />
        </div>

        <p className="mt-10">
          Open to full-time roles and freelance projects. {profile.workAuthorization}.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/projects" className={buttonStyles('primary')}>
            View projects
          </Link>
          <a href={resumeUrl} download className={buttonStyles('secondary')}>
            Download resume (PDF)
          </a>
        </div>
      </section>

      <Section id="about" title="About me">
        <div className="max-w-[38rem] space-y-4">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Selected projects">
        <ul className="max-w-[38rem] space-y-6">
          {projects.map((project) => (
            <li key={project.slug}>
              <h3 className="text-lg">
                <Link to={`/projects#${project.slug}`} className="text-link">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-1 text-muted">{project.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="talks" title="Talks">
        <ul className="max-w-[38rem] space-y-10">
          {talks.map((talk) => (
            <li key={talk.video.youtubeId}>
              <YouTubeEmbed video={talk.video} />
              <h3 className="mt-4 text-lg font-bold">{talk.title}</h3>
              <p className="text-muted">
                {talk.event} {talk.year}
              </p>
              {talk.summary && <p className="mt-2">{talk.summary}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills" variant="stacked">
        <SkillGroups groups={profile.skills} />
      </Section>
    </>
  )
}
