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
    variant === 'split' ? 'grid gap-4 sm:grid-cols-[11rem_1fr] sm:gap-10' : 'grid gap-6'

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={`border-t border-line pt-8 pb-14 ${layout}`}
    >
      <h2 id={`${id}-heading`} className="text-xl font-bold [font-stretch:112%]">
        {title}
      </h2>
      {/* min-w-0: grid items default to "at least as wide as my content", so a
          sideways-scrolling child (the project carousel) would stretch the
          page past the screen. This lets it shrink and scroll instead. */}
      <div className="min-w-0">{children}</div>
    </section>
  )
}
