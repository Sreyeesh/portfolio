import { Page } from '../components/Page'
import { SocialLinks } from '../components/SocialLinks'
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
        className="text-[clamp(1.25rem,5vw,2.25rem)] font-extrabold break-all text-key-dark underline decoration-2 underline-offset-8 [font-stretch:112%] hover:decoration-4"
      >
        {profile.email}
      </a>

      <div className="mt-6">
        <SocialLinks size="lg" />
      </div>

      <dl className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
        <div>
          <dt className="font-semibold">Location</dt>
          <dd className="text-muted">{profile.location}</dd>
        </div>
        <div>
          <dt className="font-semibold">Work authorization</dt>
          <dd className="text-muted">{profile.workAuthorization}</dd>
        </div>
      </dl>
    </Page>
  )
}
