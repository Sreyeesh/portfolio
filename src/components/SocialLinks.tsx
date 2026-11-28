import { profile } from '../content/site'
import { mailtoLink, resumeUrl } from '../lib/links'
import { Icon, type IconName } from './Icon'

type SocialLink = {
  icon: IconName
  /** Accessible name, read by screen readers instead of the icon. */
  label: string
  href: string
  /** Download the file instead of opening it. */
  download?: boolean
}

// LinkedIn is only shown once profile.linkedin is filled in.
const socialLinks: SocialLink[] = [
  { icon: 'email', label: `Email ${profile.name}`, href: mailtoLink() },
  { icon: 'github', label: `${profile.name} on GitHub`, href: profile.github.href },
  ...(profile.linkedin
    ? [{ icon: 'linkedin' as const, label: `${profile.name} on LinkedIn`, href: profile.linkedin.href }]
    : []),
  { icon: 'imdb', label: `${profile.name} on IMDb`, href: profile.imdb.href },
  { icon: 'resume', label: 'Download resume (PDF)', href: resumeUrl, download: true },
]

type SocialLinksProps = {
  size?: 'md' | 'lg'
}

export function SocialLinks({ size = 'md' }: SocialLinksProps) {
  const iconSize = size === 'lg' ? 'size-7' : 'size-5'

  return (
    <ul className="-mx-2 flex flex-wrap">
      {socialLinks.map((link) => (
        <li key={link.icon}>
          <a
            href={link.href}
            download={link.download}
            aria-label={link.label}
            title={link.label}
            className="inline-flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:text-ink"
          >
            <Icon name={link.icon} className={iconSize} />
          </a>
        </li>
      ))}
    </ul>
  )
}
