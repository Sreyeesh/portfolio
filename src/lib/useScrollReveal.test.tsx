import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useScrollReveal } from './useScrollReveal'

function Demo() {
  useScrollReveal('/')
  return <p data-reveal="">Hello</p>
}

describe('useScrollReveal', () => {
  it('shows everything when the browser has no IntersectionObserver', () => {
    // jsdom has no IntersectionObserver, like a very old browser.
    render(<Demo />)
    expect(screen.getByText('Hello')).toHaveAttribute('data-revealed')
    expect(document.documentElement).not.toHaveClass('js-reveal')
  })
})
