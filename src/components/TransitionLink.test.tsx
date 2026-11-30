import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { TransitionLink } from './TransitionLink'

function renderLink() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<TransitionLink to="/next">Go</TransitionLink>} />
        <Route path="/next" element={<h1>Next page</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('TransitionLink', () => {
  afterEach(() => {
    // jsdom has no startViewTransition; remove the fake after each test.
    delete (document as Partial<Document>).startViewTransition
  })

  it('wraps the navigation in a view transition when the browser supports it', async () => {
    const start = vi.fn((update: () => void) => update())
    document.startViewTransition = start as unknown as Document['startViewTransition']
    renderLink()

    await userEvent.click(screen.getByRole('link', { name: 'Go' }))

    expect(start).toHaveBeenCalledOnce()
    expect(screen.getByRole('heading', { name: 'Next page' })).toBeInTheDocument()
  })

  it('works as a normal link when the browser has no view transitions', async () => {
    renderLink()
    await userEvent.click(screen.getByRole('link', { name: 'Go' }))
    expect(screen.getByRole('heading', { name: 'Next page' })).toBeInTheDocument()
  })
})
