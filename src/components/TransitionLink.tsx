import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { NavLink, useNavigate, type NavLinkProps } from 'react-router'

type TransitionLinkProps = NavLinkProps & {
  /** Internal path, e.g. "/projects" or "/projects#opera-ee". */
  to: string
}

/**
 * A NavLink that animates the page change with the browser's View Transitions
 * API (the animation itself is in index.css). Browsers without the API, and
 * clicks that open a new tab (Ctrl, Cmd, Shift, middle click), behave like a
 * normal link.
 * Docs: https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition
 */
export function TransitionLink({ to, onClick, ...props }: TransitionLinkProps) {
  const navigate = useNavigate()

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event)
    const opensElsewhere =
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (event.defaultPrevented || opensElsewhere || !document.startViewTransition) return

    event.preventDefault()
    // flushSync makes React render the new page right away, so the browser
    // can take its "after" snapshot inside the transition.
    document.startViewTransition(() => {
      flushSync(() => navigate(to))
    })
  }

  return <NavLink to={to} onClick={handleClick} {...props} />
}
