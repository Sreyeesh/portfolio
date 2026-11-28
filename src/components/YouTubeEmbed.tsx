import { useState } from 'react'
import type { Video } from '../content/types'

type YouTubeEmbedProps = {
  video: Video
  /**
   * Set for a video near the top of the page: loads the thumbnail right away
   * with high priority instead of waiting until it scrolls into view.
   */
  priority?: boolean
}

/**
 * Click-to-load YouTube player. Shows only the thumbnail until the visitor
 * presses play, so YouTube's player scripts (about 1 MB) don't slow down the
 * page. Uses youtube-nocookie.com, so no tracking cookies before playing.
 */
export function YouTubeEmbed({ video, priority = false }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false)
  const { youtubeId, title } = video

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-ink">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full cursor-pointer"
        >
          <span className="sr-only">Play video: {title}</span>
          {/* WebP is about 60% smaller; the JPEG is a fallback for old browsers. */}
          <picture>
            <source
              type="image/webp"
              srcSet={`https://i.ytimg.com/vi_webp/${youtubeId}/maxresdefault.webp`}
            />
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
              alt=""
              width={1280}
              height={720}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
              className="size-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
          </picture>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 flex size-18 -translate-1/2 items-center justify-center rounded-full bg-key text-ink shadow-lg transition-transform group-hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  )
}
