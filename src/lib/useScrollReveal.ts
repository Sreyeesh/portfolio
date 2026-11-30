import { useLayoutEffect } from 'react'

/**
 * Apple-style scroll reveal. Elements marked with `data-reveal` play a short
 * fade-and-slide animation (in index.css) every time they scroll into view,
 * in both directions:
 *
 * - Scrolling down, an element rises in from below.
 * - Scrolling back up, it drops in from above.
 * - Once it is fully off screen it resets, ready to animate again.
 *
 * Elements already on screen when a page opens are shown straight away, so
 * nothing above the fold flickers or waits. Without IntersectionObserver, or
 * with reduced motion, everything is simply shown.
 *
 * Runs again on every page change (`key`), before the browser paints.
 * Docs: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
 */
export function useScrollReveal(key: string) {
  useLayoutEffect(() => {
    const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    const show = (el: HTMLElement) => {
      el.dataset.revealed = ''
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach(show)
      return
    }

    // Show what's already on screen right away.
    for (const el of elements) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) show(el)
    }
    // Turns on the hidden starting state in index.css. Added only now, so
    // without this script the content is always visible.
    document.documentElement.classList.add('js-reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (entry.isIntersecting) {
            show(el)
          } else {
            // Off screen: reset it, and remember which side it left from, so
            // it comes back in from that side ("above" when scrolling up).
            const leftAbove = entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0)
            el.dataset.revealFrom = leftAbove ? 'above' : 'below'
            delete el.dataset.revealed
          }
        }
      },
      // Counts as "in view" once it is 10% of the screen above the bottom edge.
      { rootMargin: '0px 0px -10% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])
}
