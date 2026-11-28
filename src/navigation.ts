export type NavItem = {
  to: string
  label: string
}

// Main navigation, in display order. Home is reached through the site name
// in the header, so it is not listed here. Every path here needs an entry in
// src/content/pages.ts (a test checks this).
export const navItems: NavItem[] = [
  { to: '/projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]
