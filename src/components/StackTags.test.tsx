import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StackTags } from './StackTags'

describe('StackTags', () => {
  it('shows each technology as an item in a labelled list', () => {
    render(<StackTags items={['React', 'TypeScript', 'Docker']} label="Demo tech stack" />)

    const list = screen.getByRole('list', { name: 'Demo tech stack' })
    const items = within(list).getAllByRole('listitem')

    expect(items.map((item) => item.textContent)).toEqual(['React', 'TypeScript', 'Docker'])
  })

  it('shows only the first `max` items plus a count of the rest', () => {
    render(<StackTags items={['A', 'B', 'C', 'D', 'E']} label="Demo tech stack" max={3} />)

    const list = screen.getByRole('list', { name: 'Demo tech stack' })
    const items = within(list).getAllByRole('listitem')

    expect(items).toHaveLength(4)
    expect(items[3]).toHaveTextContent('and 2 more')
  })
})
