import { buttonStyles } from '../components/buttonStyles'
import { Icon, type IconName } from '../components/Icon'
import { Page } from '../components/Page'
import { pages } from '../content/pages'
import { profile } from '../content/site'
import { mailtoLink, resumeUrl } from '../lib/links'

type ProfileLink = {
  icon: IconName
  label: string
  href: string
  /** Download the file instead of opening it. */
  download?: boolean
}

// LinkedIn is only shown once profile.linkedin is filled in.
const profileLinks: ProfileLink[] = [
  { icon: 'github', label: 'GitHub', href: profile.github.href },
  ...(profile.linkedin ? [{ icon: 'linkedin' as const, label: 'LinkedIn', href: profile.linkedin.href }] : []),
  { icon: 'imdb', label: 'IMDb credits', href: profile.imdb.href },
  { icon: 'resume', label: 'Resume (PDF)', href: resumeUrl, download: true },
]

const quickFacts = [
  profile.location,
  'Pacific Time',
  profile.workAuthorization,
  'Replies within two business days',
]

const cardStyle = 'flex flex-col rounded-lg border border-line bg-surface p-5 sm:p-6'
const secondaryLinkStyle =
  'mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-key-dark transition hover:translate-x-1'

export function ContactPage() {
  return (
    <Page
      meta={pages.contact}
      heading="Contact"
      intro="Hiring for a DevOps and Infrastructure Engineer role or infrastructure/automation consulting? Email is the best way to reach me."
      // Availability, with a softly pulsing dot (still, with reduced motion).
      actions={
        <p className="inline-flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-4 py-2 text-sm font-semibold sm:rounded-full">
          <span aria-hidden="true" className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-key opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-key-dark" />
          </span>
          Open to US Remote / Hybrid &amp; Consulting
        </p>
      }
    >

      {/* One card for hiring managers, with a pre-filled subject line. */}
      <ul className="grid max-w-xl gap-6">
        <li data-reveal="" className={cardStyle}>
          <h2 className="text-xl font-bold [font-stretch:112%]">Hiring for a role or consulting?</h2>
          <p className="mt-2 text-muted">
            Open to US Remote / Hybrid roles and infrastructure/automation consulting. {profile.workAuthorization}.
          </p>
          <div className="mt-auto pt-6">
            <a href={mailtoLink('Full-time role')} className={buttonStyles('primary')}>
              Email about a role
            </a>
          </div>
          <a href={resumeUrl} download className={secondaryLinkStyle}>
            Download resume (PDF) <span aria-hidden="true">→</span>
          </a>
        </li>
      </ul>

      <section aria-labelledby="elsewhere-heading" data-reveal="" className="mt-14">
        <h2 id="elsewhere-heading" className="text-sm font-semibold text-muted">
          Find me elsewhere
        </h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {profileLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                download={link.download}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 font-medium transition hover:-translate-y-0.5 hover:border-key active:scale-95"
              >
                <Icon name={link.icon} className="size-5 text-key-dark" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ul aria-label="Quick facts" data-reveal="" className="mt-14 flex flex-wrap gap-2 border-t border-line pt-8">
        {quickFacts.map((fact) => (
          <li key={fact} className="rounded-full bg-surface px-3 py-1 text-sm text-muted ring-1 ring-line">
            {fact}
          </li>
        ))}
      </ul>
    </Page>
  )
}
