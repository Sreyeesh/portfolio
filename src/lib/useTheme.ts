import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const systemDarkQuery = '(prefers-color-scheme: dark)'

/** The theme the script in index.html already applied to <html>. */
function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
}

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null // Storage can be blocked, e.g. in private browsing.
  }
}

/**
 * Light or dark theme. Follows the system setting until the visitor picks one
 * with the toggle; after that their choice is remembered.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  // Follow system changes (e.g. the OS switching to dark at sunset), but only
  // while the visitor hasn't picked a theme themselves.
  useEffect(() => {
    const query = window.matchMedia?.(systemDarkQuery)
    if (!query) return

    const onSystemChange = (event: MediaQueryListEvent) => {
      if (savedTheme()) return
      const next: Theme = event.matches ? 'dark' : 'light'
      applyTheme(next)
      setTheme(next)
    }
    query.addEventListener('change', onSystemChange)
    return () => query.removeEventListener('change', onSystemChange)
  }, [])

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not saved, but the theme still changes for this visit.
    }
  }

  return { theme, toggleTheme }
}
