import { profile } from '../content/site'
import { mailtoLink, resumeUrl } from '../lib/links'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {profile.name}
        </p>
        <ul className="-mx-2 flex flex-wrap">
          <li>
            <a href={mailtoLink()} className="inline-flex min-h-11 items-center px-2 hover:text-ink hover:underline">
              Email
            </a>
          </li>
          <li>
            <a href={profile.github.href} className="inline-flex min-h-11 items-center px-2 hover:text-ink hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={resumeUrl} download className="inline-flex min-h-11 items-center px-2 hover:text-ink hover:underline">
              Resume (PDF)
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
