import { Link } from 'react-router'
import { buttonStyles } from '../components/buttonStyles'
import { TagList } from '../components/TagList'
import { profile, projects } from '../content/site'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { resumeUrl } from '../lib/links'

export function HomePage() {
  useDocumentMeta(
    `${profile.name} | ${profile.title}`,
    'Full-stack developer building web apps with Python/Django and React/TypeScript, shipped with Docker and CI/CD. Available for full-time roles and freelance work.',
  )

  return (
    <>
      <section aria-labelledby="intro-heading" className="mb-16">
        <p className="font-medium text-teal-800">{profile.title}</p>
        <h1
          id="intro-heading"
          className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
        >
          {profile.name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-gray-700">{profile.tagline}</p>
        <p className="mt-4 text-gray-700">
          Open to full-time roles and freelance projects. {profile.workAuthorization}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/projects" className={buttonStyles('primary')}>
            View projects
          </Link>
          <a href={resumeUrl} download className={buttonStyles('secondary')}>
            Download resume (PDF)
          </a>
        </div>
      </section>

      <section aria-labelledby="about-heading" className="mb-16">
        <h2 id="about-heading" className="text-2xl font-semibold text-gray-900">
          About me
        </h2>
        <div className="mt-4 max-w-2xl space-y-4 text-gray-700">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="mb-16">
        <h2 id="projects-heading" className="text-2xl font-semibold text-gray-900">
          Selected projects
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug} className="rounded-lg border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900">
                <Link
                  to={`/projects#${project.slug}`}
                  className="underline-offset-4 hover:underline"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-gray-700">{project.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-2xl font-semibold text-gray-900">
          Skills
        </h2>
        <dl className="mt-6 space-y-5">
          {profile.skills.map((group) => (
            <div key={group.name}>
              <dt className="mb-2 font-medium text-gray-900">{group.name}</dt>
              <dd>
                <TagList items={group.items} label={group.name} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
