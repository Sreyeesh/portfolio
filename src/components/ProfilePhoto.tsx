import type { Photo } from '../content/types'

type ProfilePhotoProps = {
  photo: Photo
  /** Extra classes for size and placement, e.g. "size-44 lg:size-64". */
  className?: string
}

/**
 * A square, rounded photo. `srcSet` lists every file with its width, and
 * `sizes` tells the browser how wide the photo is shown, so it can pick the
 * smallest file that still looks sharp (the 800px one on high-density screens).
 * It sits at the top of the page, so it loads right away instead of lazily.
 * Docs: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images
 */
export function ProfilePhoto({ photo, className = '' }: ProfilePhotoProps) {
  const [smallest] = photo.sources
  const srcSet = photo.sources.map(({ src, width }) => `${src} ${width}w`).join(', ')

  return (
    <img
      src={smallest.src}
      srcSet={srcSet}
      // Matches the size classes used on the home page: 11rem, 16rem from lg up.
      sizes="(min-width: 1024px) 16rem, 11rem"
      alt={photo.alt}
      // Width and height reserve the space before the file arrives, so the
      // text doesn't jump when it loads. CSS sets the shown size.
      width={smallest.width}
      height={smallest.width}
      fetchPriority="high"
      className={`rounded-3xl object-cover ${className}`}
    />
  )
}
