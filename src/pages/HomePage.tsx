import { BentoGrid } from '../components/BentoGrid'
import { buttonStyles } from '../components/buttonStyles'
import { CareerTimeline } from '../components/CareerTimeline'
import { Icon } from '../components/Icon'
import { ProfilePhoto } from '../components/ProfilePhoto'
import { ProjectCarousel } from '../components/ProjectCarousel'
import { Section } from '../components/Section'
import { SkillGroups } from '../components/SkillGroups'
import { YouTubeEmbed } from '../components/YouTubeEmbed'
import { pages } from '../content/pages'
import { projects } from '../content/projects'
import { glance, jobs, profile, talks } from '../content/site'
import { careerEras } from '../lib/career'
import { resumeUrl } from '../lib/links'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export function HomePage() {
  useDocumentMeta(pages.home.title, pages.home.description)
  const eras = careerEras(jobs, new Date().getFullYear())

  return (
    <>
      <section aria-labelledby="intro-heading" className="pb-20 sm:pb-32">
        {/* Phones: photo above the name. From lg up: name left, photo right.
            The photo comes after the text in the HTML, so screen readers hear
            the name first; `order-first` only changes where it is drawn. */}
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_16rem] lg:gap-12">
          <div>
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
            <p className="mt-4 max-w-[38rem] text-lg font-semibold text-muted">
              {profile.title}
            </p>
            <p className="mt-6 max-w-[38rem] text-2xl font-semibold [font-stretch:112%]">
              {profile.tagline}
            </p>
          </div>
          <ProfilePhoto photo={profile.photo} className="order-first size-44 lg:order-none lg:size-64" />
        </div>

        <p className="mt-8 text-base font-medium text-muted">
          {profile.location} · {profile.workAuthorization} · Open to US Remote / Hybrid roles and infrastructure/automation consulting.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a href={resumeUrl} download className={`${buttonStyles('primary')} gap-2`}>
            <Icon name="resume" className="size-5" />
            Download resume (PDF)
          </a>
          <a href={profile.github.href} className={`${buttonStyles('secondary')} gap-2`}>
            <Icon name="github" className="size-5" />
            GitHub
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin.href} className={`${buttonStyles('secondary')} gap-2`}>
              <Icon name="linkedin" className="size-5" />
              LinkedIn
            </a>
          )}
        </div>

        <div className="mt-10 max-w-[44rem]">
          <CareerTimeline eras={eras} />
        </div>
      </section>

      <Section id="glance" title="At a glance" variant="stacked">
        <BentoGrid tiles={glance} />
      </Section>

      <Section id="about" title="About me">
        <div className="max-w-[38rem] space-y-4">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Selected projects">
        <ProjectCarousel projects={projects} />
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
