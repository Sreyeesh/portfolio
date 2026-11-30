import { useEffect, useId, useRef, useState } from 'react'
import type { Project } from '../content/schema'
import { ProjectCard } from './ProjectCard'

type ProjectCarouselProps = {
  projects: Project[]
}

/** How long one wheel "notch" locks the carousel, so one scroll moves one card. */
const WHEEL_LOCK_MS = 500

/** Scrolls the list so slide `index` is in view. */
function scrollToSlide(list: HTMLUListElement, index: number) {
  const slide = list.children[index]
  if (!(slide instanceof HTMLElement)) return
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  list.scrollTo({
    left: slide.offsetLeft - list.offsetLeft,
    behavior: reduceMotion ? 'auto' : 'smooth',
  })
}

/**
 * One project card at a time. Move with the mouse wheel, a trackpad or touch
 * swipe (CSS scroll snap), or the dots underneath.
 * At the first and last card the wheel is released, so the page keeps scrolling.
 * Docs: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap
 * Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/carousel/
 */
export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const listId = useId()
  const listRef = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const count = projects.length

  // Mouse wheel: one card per scroll. Added by hand because React's onWheel
  // is "passive", which means it can't stop the page from scrolling.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let locked = false
    let timer: number | undefined

    function handleWheel(event: WheelEvent) {
      if (!list || list.clientWidth === 0) return
      // Sideways trackpad swipes already scroll the list natively.
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return

      const showing = Math.round(list.scrollLeft / list.clientWidth)
      const target = showing + Math.sign(event.deltaY)
      // Past either end: do nothing, so the page scrolls as normal.
      if (target < 0 || target >= count) return

      event.preventDefault()
      if (locked) return
      locked = true
      scrollToSlide(list, target)
      timer = window.setTimeout(() => (locked = false), WHEEL_LOCK_MS)
    }

    list.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      list.removeEventListener('wheel', handleWheel)
      window.clearTimeout(timer)
    }
  }, [count])

  /** After any scroll (wheel, swipe or dot), work out which slide is showing. */
  function handleScroll() {
    const list = listRef.current
    if (!list || list.clientWidth === 0) return
    setCurrent(Math.round(list.scrollLeft / list.clientWidth))
  }

  function goTo(index: number) {
    if (listRef.current) scrollToSlide(listRef.current, index)
    setCurrent(index)
  }

  return (
    <div className="max-w-[38rem]">
      {/* Padding plus matching negative margin leaves room for the focus
          outline, which a scrolling container would otherwise clip. */}
      <ul
        id={listId}
        ref={listRef}
        aria-label="Projects"
        onScroll={handleScroll}
        className="-m-2 flex snap-x snap-mandatory gap-4 overflow-x-auto p-2 [scrollbar-width:none]"
      >
        {projects.map((project, index) => (
          <li
            key={project.slug}
            aria-label={`${index + 1} of ${count}`}
            aria-roledescription="slide"
            className="w-full shrink-0 snap-center"
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-3 flex justify-center">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            aria-label={`Show ${project.name}`}
            aria-current={index === current ? 'true' : undefined}
            aria-controls={listId}
            onClick={() => goTo(index)}
            // 44px tap target around a small visible dot.
            className="group flex size-11 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full transition group-active:scale-150 ${
                index === current ? 'bg-key-dark' : 'bg-line group-hover:bg-muted'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Tells screen reader users which project is showing after a change. */}
      <p className="sr-only" aria-live="polite">
        Project {current + 1} of {count}: {projects[current]?.name}
      </p>
    </div>
  )
}
