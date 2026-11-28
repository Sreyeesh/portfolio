import type { CSSProperties } from 'react'
import { eraLength, type Era, type EraCategory } from '../lib/career'

type CareerTimelineProps = {
  eras: Era[]
}

const barColors: Record<EraCategory, string> = {
  studio: 'bg-ink',
  software: 'bg-key',
}

/**
 * A render-progress-style bar: each era's width matches how many years it
 * lasted. The bars fill once on page load (skipped with reduced motion).
 */
export function CareerTimeline({ eras }: CareerTimelineProps) {
  // flex-grow by years makes widths proportional; basis 0 makes it exact.
  const sizeFor = (era: Era): CSSProperties => ({ flex: `${eraLength(era)} 1 0` })

  return (
    <figure aria-label="Career timeline">
      <div className="flex h-3 gap-1" aria-hidden="true">
        {eras.map((era, index) => (
          <div
            key={era.category}
            style={{ ...sizeFor(era), animationDelay: `${index * 0.9}s` }}
            className={`origin-left animate-fill rounded-sm ${barColors[era.category]}`}
          />
        ))}
      </div>

      <ul className="mt-3 flex flex-col gap-3 sm:flex-row sm:gap-1">
        {eras.map((era) => (
          <li key={era.category} style={sizeFor(era)} className="flex gap-2 sm:block">
            <span
              aria-hidden="true"
              className={`mt-1.5 size-3 shrink-0 rounded-sm sm:hidden ${barColors[era.category]}`}
            />
            <span>
              <span className="block font-semibold">{era.label}</span>
              <span className="block text-sm text-muted">
                {era.startYear} to {era.current ? 'now' : era.endYear}
                {!era.current && `, ${eraLength(era)} years`}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
