import { buttonStyles } from '../components/buttonStyles'
import { Page } from '../components/Page'
import { ServiceCard } from '../components/ServiceCard'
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
      <ul className="grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </ul>

      <section aria-labelledby="process-heading" className="mt-16">
        <h2 id="process-heading" className="text-2xl font-semibold text-gray-900">
          How I work
        </h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2">
          {process.map((step, index) => (
            <li key={step.title}>
              <h3 className="font-semibold text-gray-900">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1 text-gray-700">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="start-heading" className="mt-16 rounded-lg bg-gray-50 p-6">
        <h2 id="start-heading" className="text-2xl font-semibold text-gray-900">
          Have a project in mind?
        </h2>
        <p className="mt-2 text-gray-700">
          Send a short description of what you need and I will reply within two business days.
        </p>
        <a href={mailtoLink('Freelance project')} className={`mt-6 ${buttonStyles('primary')}`}>
          Email me about a project
        </a>
      </section>
    </Page>
  )
}
