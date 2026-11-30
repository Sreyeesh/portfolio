import { buttonStyles } from '../components/buttonStyles'
import { Page } from '../components/Page'
import { pages } from '../content/pages'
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
        {/* Phones: steps stacked, joined by a vertical line.
            Wider screens: four columns, joined by a horizontal line.
            Hover (devices that can hover only): the step's circle and text
            float up, the circle fills, and the title and the line to the
            next step turn green. The line itself stays put, so it still
            meets the next circle. */}
        <ol className="grid gap-8 sm:grid-cols-4 sm:gap-6">
          {process.map((step, index) => (
            <li
              key={step.title}
              className="group relative grid grid-cols-[2.75rem_1fr] gap-x-4 after:absolute after:transition-colors hover:after:bg-key after:top-12 after:bottom-[-1.75rem] after:left-[1.3rem] after:w-0.5 after:bg-line last:after:hidden sm:block sm:after:top-[1.3rem] sm:after:right-[-1.25rem] sm:after:bottom-auto sm:after:left-14 sm:after:h-0.5 sm:after:w-auto"
            >
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full border-2 border-key-dark bg-paper text-lg font-extrabold text-key-dark transition duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:bg-key-dark group-hover:text-paper group-hover:shadow-lg group-hover:shadow-key/30 [font-stretch:125%]"
              >
                {index + 1}
              </span>
              <div className="transition duration-300 group-hover:-translate-y-1.5 sm:mt-4">
                <h3 className="font-bold transition-colors group-hover:text-key-dark">{step.title}</h3>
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
