import type { ReactNode } from 'react'

type TimelineItemProps = {
  /** Shown next to the dot, e.g. "Jul 2022 – Present". */
  period: string
  /** Ongoing (a current job, a course in progress): filled dot with a ring. */
  current?: boolean
  /** The entry itself: title, details. Its heading turns green on hover. */
  children: ReactNode
}

/**
 * One entry on a vertical timeline (Experience page). Use inside an <ol>.
 * Wider screens:  period | dot and line | entry.
 * Phones:         dot and line | period above the entry.
 * The line runs from this dot down to the next entry, and is hidden after
 * the last one. On hover the dot fills and grows, the entry nudges up, its
 * heading and the line below it turn green.
 */
export function TimelineItem({ period, current = false, children }: TimelineItemProps) {
  return (
    <li
      data-reveal=""
      className="group grid grid-cols-[1.5rem_1fr] gap-x-4 sm:grid-cols-[9rem_1.5rem_1fr] sm:gap-x-6"
    >
      <p className="col-start-2 text-sm text-muted tabular-nums sm:col-start-1 sm:row-start-1 sm:pt-1 sm:text-right">
        {period}
      </p>

      {/* The rail: a dot, and a line down to the next entry. Decorative. */}
      <div
        aria-hidden="true"
        className="relative col-start-1 row-span-2 row-start-1 flex justify-center after:absolute after:top-6 after:-bottom-10 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-line after:transition-colors group-last:after:hidden group-hover:after:bg-key sm:col-start-2 sm:row-span-1"
      >
        <span
          className={`mt-1.5 size-4 rounded-full border-2 border-key-dark transition duration-300 group-hover:scale-125 group-hover:bg-key-dark ${
            current ? 'bg-key-dark ring-4 ring-key/25' : 'bg-paper'
          }`}
        />
      </div>

      <div className="col-start-2 max-w-[38rem] transition duration-300 group-hover:-translate-y-0.5 sm:col-start-3 sm:row-start-1 [&_h3]:transition-colors group-hover:[&_h3]:text-key-dark">
        {children}
      </div>
    </li>
  )
}
