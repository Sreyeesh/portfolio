import { buttonStyles } from '../components/buttonStyles'
import { Page } from '../components/Page'
import { Section } from '../components/Section'
import { ServiceItem } from '../components/ServiceItem'
import { services } from '../content/site'
import { mailtoLink } from '../lib/links'

const process = [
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
      title="Freelance services | Sreyeesh Garimella"
      description="Freelance full-stack development: Django and React web apps, replacing spreadsheets with apps, CI/CD and deployment, and Python automation."
      heading="Freelance services"
      intro="I help small teams replace manual work with reliable web apps and automation."
    >
      <ul className="grid gap-x-10 gap-y-12 pb-16 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceItem key={service.title} service={service} />
        ))}
      </ul>

      <Section id="process" title="How I work">
        <ol className="max-w-[38rem] space-y-6">
          {process.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr]">
              <span
                aria-hidden="true"
                className="text-2xl leading-none font-extrabold text-key-dark [font-stretch:125%]"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-bold">{step.title}</h3>
                <p className="mt-1 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <section
        aria-labelledby="start-heading"
        className="rounded-lg bg-ink px-6 py-10 text-paper sm:px-10"
      >
        <h2 id="start-heading" className="text-2xl font-extrabold [font-stretch:112%]">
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
