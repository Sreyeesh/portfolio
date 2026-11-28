import { describe, expect, it } from 'vitest'
import { mailtoLink } from './links'

describe('mailtoLink', () => {
  it('links to the email address', () => {
    expect(mailtoLink()).toBe('mailto:toucan.sg@gmail.com')
  })

  it('adds an encoded subject line', () => {
    expect(mailtoLink('Freelance project')).toBe(
      'mailto:toucan.sg@gmail.com?subject=Freelance%20project',
    )
  })
})
