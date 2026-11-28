import { NavLink } from 'react-router'
import { profile } from '../content/site'
import { navItems } from '../navigation'

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-4xl flex-col gap-1 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        {/* The site name is the Home link. NavLink marks it aria-current on "/". */}
        <NavLink
          to="/"
          end
          className="inline-flex min-h-11 items-center text-lg font-extrabold [font-stretch:125%]"
        >
          {profile.name}
        </NavLink>
        <nav aria-label="Main">
          <ul className="-mx-2 flex flex-wrap sm:-mx-2.5">
            {navItems.map((item) => (
              <li key={item.to}>
                {/* NavLink adds aria-current="page" to the active link. */}
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center px-2 underline-offset-8 sm:px-2.5 ${
                      isActive
                        ? 'font-semibold underline decoration-key decoration-[3px]'
                        : 'text-muted hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
