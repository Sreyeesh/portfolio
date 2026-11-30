import type { ReactNode } from 'react'

type SectionProps = {
  /** Used for the heading id, so the section is labelled for screen readers. */
  id: string
  title: string
  /**
   * "split": heading in a left column on wide screens (default).
   * "stacked": heading above the content, for content that has its own columns.
   */
  variant?: 'split' | 'stacked'
  children: ReactNode
}

export function Section({ id, title, variant = 'split', children }: SectionProps) {
  const layout =
    variant === 'split' ? 'grid gap-4 sm:grid-cols-[13rem_1fr] sm:gap-12' : 'grid gap-8'

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={`border-t border-line pt-12 pb-20 sm:pt-16 sm:pb-28 ${layout}`}
    >
      <h2 id={`${id}-heading`} data-reveal="" className="text-2xl leading-tight font-bold tracking-tight [font-stretch:112%] sm:text-[1.75rem]">
        {title}
      </h2>
      {/* min-w-0: grid items default to "at least as wide as my content", so a
          sideways-scrolling child (the project carousel) would stretch the
          page past the screen. This lets it shrink and scroll instead. */}
      <div data-reveal="1" className="min-w-0">
        {children}
      </div>
    </section>
  )
}
