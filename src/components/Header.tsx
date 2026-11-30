import { useRef, useState, type KeyboardEvent } from 'react'
import { profile } from '../content/site'
import { navItems } from '../navigation'
import { TransitionLink } from './TransitionLink'
import { Icon } from './Icon'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  // Only matters on small screens: the menu is always visible from `sm` up.
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = () => setMenuOpen(false)

  // Escape closes the menu and puts focus back on the button.
  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header className="border-b border-line [view-transition-name:site-header]" onKeyDown={handleKeyDown}>
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* The site name is the Home link. TransitionLink (a NavLink) marks it aria-current on "/". */}
        <TransitionLink
          to="/"
          end
          onClick={closeMenu}
          className="order-1 inline-flex min-h-11 items-center text-lg font-extrabold [font-stretch:125%]"
        >
          {profile.name}
        </TransitionLink>

        {/* Theme toggle and (on phones) the menu button. `order` keeps these on
            the first row on phones and puts them after the nav on desktop. */}
        <div className="order-2 flex items-center sm:order-3 sm:ml-2">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-md hover:bg-line/50 sm:hidden"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
            <span className="sr-only">Menu</span>
          </button>
        </div>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${menuOpen ? 'block' : 'hidden'} order-3 w-full sm:order-2 sm:ml-auto sm:block sm:w-auto`}
        >
          <ul className="flex flex-col border-t border-line py-2 sm:-mx-2.5 sm:flex-row sm:border-0 sm:py-0">
            {navItems.map((item) => (
              <li key={item.to}>
                {/* TransitionLink (a NavLink) adds aria-current="page" to the active link. */}
                <TransitionLink
                  to={item.to}
                          onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center text-lg underline-offset-8 sm:inline-flex sm:min-h-11 sm:px-2.5 sm:text-base ${
                      isActive
                        ? 'font-semibold underline decoration-key decoration-[3px]'
                        : 'text-muted hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
