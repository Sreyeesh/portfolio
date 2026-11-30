import type { GlanceSize, GlanceTile, GlanceTone } from '../content/types'
import { TransitionLink } from './TransitionLink'

type BentoGridProps = {
  tiles: GlanceTile[]
}

// Record<…> makes TypeScript require a class for every size and tone, so a
// new size or tone can't be added to the type without styling it here.
const sizeClasses: Record<GlanceSize, string> = {
  // 2x2 on wide screens; full width on tablets.
  large: 'sm:col-span-2 lg:row-span-2',
  wide: 'sm:col-span-2',
  small: '',
}

const toneClasses: Record<GlanceTone, string> = {
  plain: 'border border-line bg-surface',
  inverse: 'bg-ink text-paper',
  accent: 'bg-key-dark text-paper',
}

// The big value: largest on the 2x2 tile.
const valueClasses: Record<GlanceSize, string> = {
  large: 'text-[clamp(3rem,8vw,5rem)]',
  wide: 'text-[clamp(1.5rem,3.5vw,2rem)]',
  // Small tiles are narrow on desktop: sized so a single word like "opera.ee" fits.
  small: 'text-[clamp(1.5rem,3vw,1.75rem)]',
}

/**
 * The home page "At a glance" bento grid: tiles of different sizes, each
 * showing one fact. Phones: one column. Tablets: two. Wide screens: four,
 * with the large tile covering a 2x2 block.
 *
 * Tiles with a `to` path are links (the stretched-link pattern: the link
 * wraps the value and label, and its ::after layer covers the tile). Only
 * those tiles lift on hover, so nothing looks clickable that isn't.
 */
export function BentoGrid({ tiles }: BentoGridProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((tile, index) => {
        const { value, label, detail, size, tone = 'plain', to } = tile
        const text = (
          <>
            <span
              className={`block leading-none font-extrabold tracking-tight [font-stretch:112%] ${valueClasses[size]}`}
            >
              {value}
            </span>
            {/* The space keeps "15 years" and the label apart for screen
                readers; the spans are blocks, so it isn't visible. */}{' '}
            <span className="mt-3 block font-semibold">{label}</span>
          </>
        )

        return (
          <li
            key={value}
            // Tiles come in one after another: every other tile waits a beat.
            data-reveal={index % 2 === 1 ? '1' : ''}
            className={`relative flex flex-col justify-end rounded-2xl p-6 ${sizeClasses[size]} ${toneClasses[tone]} ${
              size === 'large' ? 'min-h-64 lg:min-h-0' : 'min-h-40'
            } ${
              to
                ? // pt-14 gives the → in the corner its own row above the text.
                  'group pt-14 transition hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-key-dark'
                : ''
            }`}
          >
            {to ? (
              <TransitionLink
                to={to}
                className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
              >
                {text}
              </TransitionLink>
            ) : (
              <p>{text}</p>
            )}
            {detail && <p className="mt-1 text-sm opacity-80">{detail}</p>}
            {to && (
              <span
                aria-hidden="true"
                className="absolute top-5 right-6 text-xl opacity-60 transition group-hover:translate-x-1 group-hover:opacity-100"
              >
                →
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
