import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { YouTubeEmbed } from './YouTubeEmbed'

const video = { youtubeId: 'abc123', title: 'Demo walkthrough' }

describe('YouTubeEmbed', () => {
  it('shows only a play button until clicked, so YouTube does not load early', () => {
    render(<YouTubeEmbed video={video} />)
    expect(screen.getByRole('button', { name: 'Play video: Demo walkthrough' })).toBeInTheDocument()
    expect(screen.queryByTitle('Demo walkthrough')).not.toBeInTheDocument()
  })

  it('loads the no-cookie player after clicking play', async () => {
    const user = userEvent.setup()
    render(<YouTubeEmbed video={video} />)

    await user.click(screen.getByRole('button', { name: 'Play video: Demo walkthrough' }))

    const player = screen.getByTitle('Demo walkthrough')
    expect(player).toHaveAttribute(
      'src',
      expect.stringContaining('https://www.youtube-nocookie.com/embed/abc123'),
    )
  })
})
