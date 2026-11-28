export type NavItem = {
  to: string
  label: string
}

// Main navigation, in display order. Home is reached through the site name
// in the header, so it is not listed here.
// If you add a page here, also add its path to `staticRoutes` in vite.config.ts.
export const navItems: NavItem[] = [
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]
