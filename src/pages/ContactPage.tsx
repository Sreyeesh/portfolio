import { Page } from '../components/Page'
import { profile } from '../content/site'
import { mailtoLink } from '../lib/links'

export function ContactPage() {
  return (
    <Page
      title="Contact | Sreyeesh Garimella"
      description="Contact Sreyeesh Garimella about full-time full-stack roles or freelance projects."
      heading="Contact"
      intro="Hiring for a full-stack role, or have a freelance project? Email is the best way to reach me."
    >
      <a
        href={mailtoLink()}
        className="text-xl font-semibold break-all text-teal-800 underline underline-offset-4 hover:text-teal-900 sm:text-2xl"
      >
        {profile.email}
      </a>

      <dl className="mt-10 grid gap-6 sm:grid-cols-3">
        <div>
          <dt className="font-medium text-gray-900">Location</dt>
          <dd className="text-gray-700">{profile.location}</dd>
        </div>
        <div>
          <dt className="font-medium text-gray-900">Work authorization</dt>
          <dd className="text-gray-700">{profile.workAuthorization}</dd>
        </div>
        <div>
          <dt className="font-medium text-gray-900">GitHub</dt>
          <dd>
            <a
              href={profile.github.href}
              className="text-teal-800 underline underline-offset-4 hover:text-teal-900"
            >
              {profile.github.label}
            </a>
          </dd>
        </div>
      </dl>
    </Page>
  )
}
