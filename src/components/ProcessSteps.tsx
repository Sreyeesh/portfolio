import { useEffect, useRef, useState, type PointerEvent } from 'react'

export type ProcessStep = {
  title: string
  text: string
}

type ProcessStepsProps = {
  steps: ProcessStep[]
}

/**
 * Matches phones and tablets: no connected input can hover. A touchscreen
 * laptop with a mouse or trackpad does not match, so it keeps CSS hover.
 */
const TOUCH_ONLY = '(any-hover: none)'

/**
 * The "How I work" timeline.
 * Phones: steps stacked, joined by a vertical line.
 * Wider screens: four columns, joined by a horizontal line.
 *
 * A step lights up (circle and text float up, the circle fills, the title
 * and the line to the next step turn green):
 * - with a mouse: on hover;
 * - on touch screens, which can't hover: while a finger rests on it (and
 *   off again when the finger lifts), and when it crosses the middle of the
 *   screen as you scroll.
 */
export function ProcessSteps({ steps }: ProcessStepsProps) {
  // The step in the middle of the screen (touch screens, while scrolling).
  const [active, setActive] = useState<number | null>(null)
  // The step a finger is resting on right now (touch screens).
  const [touched, setTouched] = useState<number | null>(null)
  const lit = touched ?? active
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])

  // Touch screens: light up the step that crosses a thin line across the
  // middle of the screen. The line is thinner than the gap between steps, so
  // only one step can touch it; in a gap, the last step stays lit.
  useEffect(() => {
    if (!window.matchMedia?.(TOUCH_ONLY).matches || typeof IntersectionObserver === 'undefined') {
      return
    }
    const last = steps.length - 1
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.index)
          if (entry.isIntersecting) {
            setActive(index)
            continue
          }
          // Switch off only when scrolled above the first step or below the last.
          const box = entry.boundingClientRect
          const line = entry.rootBounds
          if (!line) continue
          const aboveFirst = index === 0 && box.top > line.bottom
          const belowLast = index === last && box.bottom < line.top
          if (aboveFirst || belowLast) setActive((current) => (current === index ? null : current))
        }
      },
      // A line across the middle 1% of the screen.
      { rootMargin: '-49.5% 0px -49.5% 0px' },
    )
    itemRefs.current.forEach((item) => item && observer.observe(item))
    return () => observer.disconnect()
  }, [steps.length])

  // Like hover, for fingers: on while touching, off when the finger lifts.
  // Mouse pointers are ignored here; CSS hover handles them.
  function handleTouchStart(event: PointerEvent<HTMLLIElement>, index: number) {
    if (event.pointerType === 'touch') setTouched(index)
  }
  const handleTouchEnd = () => setTouched(null)

  return (
    <ol className="grid gap-8 sm:grid-cols-4 sm:gap-6">
      {steps.map((step, index) => (
        <li
          key={step.title}
          ref={(item) => {
            itemRefs.current[index] = item
          }}
          data-index={index}
          data-active={index === lit ? '' : undefined}
          onPointerDown={(event) => handleTouchStart(event, index)}
          onPointerUp={handleTouchEnd}
          onPointerCancel={handleTouchEnd}
          onPointerLeave={handleTouchEnd}
          className="group relative grid grid-cols-[2.75rem_1fr] gap-x-4 after:absolute after:top-12 after:bottom-[-1.75rem] after:left-[1.3rem] after:w-0.5 after:bg-line after:transition-colors last:after:hidden hover:after:bg-key data-[active]:after:bg-key sm:block sm:after:top-[1.3rem] sm:after:right-[-1.25rem] sm:after:bottom-auto sm:after:left-14 sm:after:h-0.5 sm:after:w-auto"
        >
          <span
            aria-hidden="true"
            className="flex size-11 items-center justify-center rounded-full border-2 border-key-dark bg-paper text-lg font-extrabold text-key-dark transition duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:bg-key-dark group-hover:text-paper group-hover:shadow-lg group-hover:shadow-key/30 group-data-[active]:-translate-y-1.5 group-data-[active]:scale-110 group-data-[active]:bg-key-dark group-data-[active]:text-paper group-data-[active]:shadow-lg group-data-[active]:shadow-key/30 [font-stretch:125%]"
          >
            {index + 1}
          </span>
          <div className="transition duration-300 group-hover:-translate-y-1.5 group-data-[active]:-translate-y-1.5 sm:mt-4">
            <h3 className="font-bold transition-colors group-hover:text-key-dark group-data-[active]:text-key-dark">
              {step.title}
            </h3>
            <p className="mt-1 text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
