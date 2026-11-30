import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useScrollReveal } from '../lib/useScrollReveal'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  // On page change: scroll to the top and move keyboard focus to the main
  // content, so screen reader users hear the new page instead of staying on
  // the link they clicked. For links like /projects#opera-ee, scroll to that
  // section instead. A layout effect, so it runs before the browser paints
  // and before useScrollReveal below measures what's on screen.
  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== pathname
    previousPath.current = pathname

    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      return
    }
    if (pathChanged) {
      // 'instant' overrides the smooth scrolling in index.css: a new page
      // should start at the top, not glide up to it.
      window.scrollTo({ top: 0, behavior: 'instant' })
      // preventScroll: move focus without scrolling the header out of view.
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  useScrollReveal(pathname)

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 focus:outline-none sm:px-6 sm:py-16"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
