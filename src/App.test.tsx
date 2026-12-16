import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { pages } from './content/pages'
import { projects } from './content/projects'
import { profile } from './content/site'
import { resumeUrl } from './lib/links'
import { navItems } from './navigation'
import { axeViolations, renderRoute } from './test/helpers'

// Every page: its URL, its h1 and the start of its tab title.
const routes = [
  { path: '/', heading: 'Sreyeesh Garimella', title: 'Sreyeesh Garimella | DevOps & Infrastructure Engineer' },
  { path: '/projects', heading: 'Projects', title: 'Projects |' },
  { path: '/experience', heading: 'Experience', title: 'Experience |' },
  { path: '/contact', heading: 'Contact', title: 'Contact |' },
  { path: '/no-such-page', heading: 'Page not found', title: 'Page not found |' },
]

describe.each(routes)('page $path', ({ path, heading, title }) => {
  it('has exactly one h1 with the right text', () => {
    renderRoute(path)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent(heading)
  })

  it('sets the browser tab title', () => {
    renderRoute(path)
    expect(document.title.startsWith(title)).toBe(true)
  })

  it('has no accessibility violations', async () => {
    const { container } = renderRoute(path)
    expect(await axeViolations(container)).toEqual([])
  })
})

describe('layout', () => {
  it('has a skip link to the main content', () => {
    renderRoute('/')
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('marks the current page in the navigation', () => {
    renderRoute('/projects')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(within(nav).getByRole('link', { name: 'Experience' })).not.toHaveAttribute(
      'aria-current',
    )
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const button = screen.getByRole('button', { name: 'Menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')

    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')

    // Choosing a page closes the menu.
    await user.click(screen.getByRole('link', { name: 'Projects' }))
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu with Escape and returns focus to the button', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const button = screen.getByRole('button', { name: 'Menu' })

    await user.click(button)
    await user.keyboard('{Escape}')

    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })

  it('switches to dark theme and remembers the choice', async () => {
    const user = userEvent.setup()
    document.documentElement.dataset.theme = 'light'
    renderRoute('/')

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(document.documentElement.dataset.theme).toBe('light')
    localStorage.clear()
  })

  it.each(navItems)('nav link $label has a title and description in pages.ts', ({ to }) => {
    expect(Object.values(pages).map((page) => page.path)).toContain(to)
  })

  it.each(navItems)('nav link $label leads to a real page, not the 404', ({ to }) => {
    renderRoute(to)
    expect(screen.queryByRole('heading', { name: 'Page not found' })).not.toBeInTheDocument()
  })
})

describe('projects page', () => {
  it('uses the Estonian National Opera logo as the opera.ee heading', () => {
    renderRoute('/projects')
    const heading = screen.getByRole('heading', { level: 2, name: 'Estonian National Opera (opera.ee)' })
    expect(within(heading).getByRole('img')).toBeInTheDocument()
  })
})

describe('experience page', () => {
  it('links to film credits on IMDb', () => {
    renderRoute('/experience')
    expect(screen.getByRole('link', { name: 'Film and games credits on IMDb' })).toHaveAttribute(
      'href',
      'https://www.imdb.com/name/nm4803281/',
    )
  })

  it('shows the DevOps and Infrastructure Engineering section headings with stable anchor IDs', () => {
    renderRoute('/experience')
    expect(
      screen.getByRole('heading', { level: 2, name: 'DevOps and Infrastructure Engineering' }),
    ).toHaveAttribute('id', 'software-heading')
    expect(
      screen.getByRole('heading', { level: 2, name: 'Studio Render and Pipeline Ops: Animation, VFX and Games' }),
    ).toHaveAttribute('id', 'studio-heading')
  })
})

describe('contact links', () => {
  it('links to LinkedIn', () => {
    renderRoute('/contact')
    const links = screen.getAllByRole('link', { name: 'Sreyeesh Garimella on LinkedIn' })
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/sreyeeshgarimella/')
    }
  })
})

describe('home page', () => {
  it('shows the job title under the name, outside the h1', () => {
    renderRoute('/')
    const title = screen.getByText(profile.title)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).not.toContainElement(title)
    expect(h1).toHaveTextContent(profile.name)
  })

  it('shows my photo in the hero, with alt text and a sharp version for high-density screens', () => {
    renderRoute('/')
    // Found through its h1: jsdom has no CSS, so it names the hero region
    // "SreyeeshGarimella" (no space between the two block lines).
    const hero = screen.getByRole('heading', { level: 1 }).closest('section')!
    const photo = within(hero).getByRole('img', { name: profile.photo.alt })
    expect(photo).toHaveAttribute('srcset', expect.stringContaining('800w'))
  })

  it('shows the hero location, work authorization, and primary CTAs', () => {
    renderRoute('/')
    const hero = screen.getByRole('heading', { level: 1 }).closest('section')!
    expect(
      within(hero).getByText(
        `${profile.location} · ${profile.workAuthorization} · Open to US Remote / Hybrid roles and infrastructure/automation consulting.`,
      ),
    ).toBeInTheDocument()

    const resumeLink = within(hero).getByRole('link', { name: 'Download resume (PDF)' })
    expect(resumeLink).toHaveAttribute('href', resumeUrl)
    expect(resumeLink).toHaveAttribute('download')

    expect(within(hero).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', profile.github.href)
    if (profile.linkedin) {
      expect(within(hero).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', profile.linkedin.href)
    }
  })

  it('keeps page metadata free of em dashes and the home description within 155 characters', () => {
    expect(pages.home.description.length).toBeLessThanOrEqual(155)
    for (const page of Object.values(pages)) {
      expect(page.title).not.toContain('\u2014')
      expect(page.description).not.toContain('\u2014')
    }
  })

  it('shows each project as a card linking to its section on the Projects page', () => {
    renderRoute('/')
    const section = screen.getByRole('region', { name: 'Selected projects' })
    const link = within(section).getByRole('link', { name: 'ToucanTutoring' })
    expect(link).toHaveAttribute('href', '/projects#toucan-tutoring')
  })

  it('marks the first project as current, then jumps to a project with its dot', async () => {
    const user = userEvent.setup()
    renderRoute('/')
    const section = screen.getByRole('region', { name: 'Selected projects' })
    const dot = (name: string) => within(section).getByRole('button', { name: `Show ${name}` })
    const portfolioIndex = projects.findIndex((project) => project.slug === 'portfolio')

    expect(dot('ToucanTutoring')).toHaveAttribute('aria-current', 'true')

    await user.click(dot('sreyeeshgarimella.com'))
    expect(dot('sreyeeshgarimella.com')).toHaveAttribute('aria-current', 'true')
    expect(
      within(section).getByText(`Project ${portfolioIndex + 1} of ${projects.length}: sreyeeshgarimella.com`),
    ).toBeInTheDocument()
  })

  it('shows the career timeline with both eras', () => {
    renderRoute('/')
    const timeline = screen.getByRole('figure', { name: 'Career timeline' })
    expect(within(timeline).getByText('Animation, VFX and games')).toBeInTheDocument()
    expect(within(timeline).getByText('Software and DevOps')).toBeInTheDocument()
  })

  it('shows every skill group with its skills', () => {
    renderRoute('/')
    for (const group of profile.skills) {
      const list = screen.getByRole('list', { name: group.name })
      expect(within(list).getByText(group.items[0])).toBeInTheDocument()
    }
  })

  it('shows the PyCon Estonia talk with a click-to-play video', () => {
    renderRoute('/')
    const talks = screen.getByRole('region', { name: 'Talks' })
    expect(within(talks).getByRole('heading', { name: 'Python in the Film Industry' })).toBeInTheDocument()
    expect(within(talks).getByText('PyCon Estonia 2025')).toBeInTheDocument()
    expect(within(talks).getByRole('button', { name: /^Play video: PyCon Estonia 2025/ })).toBeInTheDocument()
  })

  it('offers the resume as a download', () => {
    renderRoute('/')
    // The hero button and the footer icon both download the resume.
    const links = screen.getAllByRole('link', { name: 'Download resume (PDF)' })
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link).toHaveAttribute('href', '/Sreyeesh_Garimella_DevOps_Infrastructure_Engineer_Resume.pdf')
      expect(link).toHaveAttribute('download')
    }
  })
})

describe('contact page', () => {
  it('offers a pre-filled email for a full-time role, and nothing about freelance work', () => {
    renderRoute('/contact')
    expect(screen.getByRole('link', { name: 'Email about a role' }).getAttribute('href')).toMatch(
      /subject=Full-time%20role$/,
    )
    expect(screen.queryByText(/freelance/i)).not.toBeInTheDocument()
  })

  it('sends old /services links to the contact page', () => {
    renderRoute('/services')
    expect(screen.getByRole('heading', { level: 1, name: 'Contact' })).toBeInTheDocument()
  })
})

describe('home page at a glance', () => {
  it('shows the bento tiles, with linked tiles pointing to the right pages', () => {
    renderRoute('/')
    const section = screen.getByRole('region', { name: 'At a glance' })
    expect(within(section).getAllByRole('listitem').length).toBeGreaterThanOrEqual(6)
    expect(
      within(section).getByRole('link', { name: '10 years running Linux compute at production scale' }),
    ).toHaveAttribute('href', '/experience#studio-heading')
    expect(within(section).getByText('Tractor -> Grafana')).toBeInTheDocument()
    expect(within(section).queryByText(/200\+ nodes/i)).not.toBeInTheDocument()
    // The site is about development, not mentoring.
    expect(within(section).queryByText(/mentored/i)).not.toBeInTheDocument()
  })
})
