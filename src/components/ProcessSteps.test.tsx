import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ProcessSteps } from './ProcessSteps'

const steps = [
  { title: 'First', text: 'One' },
  { title: 'Second', text: 'Two' },
]

const stepItem = (title: string) => screen.getByRole('heading', { name: title }).closest('li')!

describe('ProcessSteps', () => {
  it('lights a step while a finger rests on it, and turns it off when lifted', async () => {
    const user = userEvent.setup()
    render(<ProcessSteps steps={steps} />)

    await user.pointer({ keys: '[TouchA>]', target: stepItem('Second') })
    expect(stepItem('Second')).toHaveAttribute('data-active')
    expect(stepItem('First')).not.toHaveAttribute('data-active')

    await user.pointer({ keys: '[/TouchA]', target: stepItem('Second') })
    expect(stepItem('Second')).not.toHaveAttribute('data-active')
  })

  it('leaves mouse clicks alone, where CSS hover does the work', async () => {
    const user = userEvent.setup()
    render(<ProcessSteps steps={steps} />)
    await user.click(stepItem('First'))
    expect(stepItem('First')).not.toHaveAttribute('data-active')
  })
})
