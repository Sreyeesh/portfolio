import { profile } from '../content/site'
import { mailtoLink, resumeUrl } from '../lib/links'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 text-sm text-gray-700 sm:flex-row sm:justify-between sm:px-6">
        <p>
          © {year} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={mailtoLink()} className="underline-offset-4 hover:underline">
              Email
            </a>
          </li>
          <li>
            <a href={profile.github.href} className="underline-offset-4 hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={resumeUrl} download className="underline-offset-4 hover:underline">
              Resume (PDF)
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
