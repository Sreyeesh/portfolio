import { buttonStyles } from '../components/buttonStyles'
import { Page } from '../components/Page'
import { ProcessSteps, type ProcessStep } from '../components/ProcessSteps'
import { pages } from '../content/pages'
import { Section } from '../components/Section'
import { ServiceItem } from '../components/ServiceItem'
import { services } from '../content/site'
import { mailtoLink } from '../lib/links'

const process: ProcessStep[] = [
  {
    title: 'Understand the workflow',
    text: 'I walk through how you work today and test the process by hand before writing code.',
  },
  {
    title: 'Build in small steps',
    text: 'You see working software early and often, not just at the end.',
  },
  {
    title: 'Test and automate',
    text: 'Automated tests and CI/CD from day one, so changes ship safely.',
  },
  {
    title: 'Hand over cleanly',
    text: 'Documented code and deployment, so your team can run it without me.',
  },
]

export function ServicesPage() {
  return (
    <Page
      meta={pages.services}
      heading="Freelance services"
      intro="I help small teams replace manual work with reliable web apps and automation."
      actions={
        <a href={mailtoLink('Freelance project')} className={buttonStyles('primary')}>
          Email me about a project
        </a>
      }
    >
      <ul className="grid gap-6 pb-20 sm:grid-cols-2 sm:pb-28">
        {services.map((service) => (
          <ServiceItem key={service.title} service={service} />
        ))}
      </ul>

      <Section id="process" title="How I work" variant="stacked">
        <ProcessSteps steps={process} />
      </Section>

      <section
        aria-labelledby="start-heading"
        className="rounded-lg bg-ink px-6 py-10 text-paper sm:px-10"
      >
        <h2 id="start-heading" className="text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-extrabold tracking-tight [font-stretch:112%]">
          Have a project in mind?
        </h2>
        <p className="mt-2 max-w-[38rem] text-line">
          Send a short description of what you need and I will reply within two business days.
        </p>
        <a href={mailtoLink('Freelance project')} className={`mt-6 ${buttonStyles('inverse')}`}>
          Email me about a project
        </a>
      </section>
    </Page>
  )
}
