export type NavItem = {
  to: string
  label: string
}

// Main navigation, in display order. Home is reached through the site name
// in the header, so it is not listed here. vite.config.ts also reads this list
// to create one HTML file per page for GitHub Pages.
export const navItems: NavItem[] = [
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]
