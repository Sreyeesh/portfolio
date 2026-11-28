import { render } from '@testing-library/react'
import axe from 'axe-core'
import { MemoryRouter } from 'react-router'
import App from '../App'

/** Renders the whole app at a URL, without a real browser address bar. */
export function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

/**
 * Runs the axe accessibility checker and returns a readable list of problems.
 * Color contrast is off because jsdom can't compute colors; Lighthouse checks
 * contrast in a real browser instead.
 */
export async function axeViolations(container: Element): Promise<string[]> {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  return results.violations.map(
    (violation) => `${violation.id}: ${violation.help} (${violation.nodes.length} element(s))`,
  )
}
