export type NavItem = {
  to: string
  label: string
}

// Main navigation, in display order.
// If you add a page here, also add its path to `staticRoutes` in vite.config.ts.
export const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]
