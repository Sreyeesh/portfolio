import { Link, NavLink } from 'react-router'
import { profile } from '../content/site'
import { navItems } from '../navigation'

export function Header() {
  return (
    <header className="border-b border-gray-200">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link to="/" className="text-lg font-bold text-gray-900">
          {profile.name}
        </Link>
        <nav aria-label="Main">
          <ul className="-mx-3 flex flex-wrap">
            {navItems.map((item) => (
              <li key={item.to}>
                {/* NavLink adds aria-current="page" to the active link. */}
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center px-3 ${
                      isActive
                        ? 'font-semibold text-teal-800 underline underline-offset-4'
                        : 'text-gray-700 hover:text-gray-900'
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
