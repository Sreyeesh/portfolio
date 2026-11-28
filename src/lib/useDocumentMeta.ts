import { useEffect } from 'react'

/**
 * Sets the browser tab title and the meta description for the current page.
 * index.html holds the defaults for the first load and for crawlers.
 */
export function useDocumentMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
  }, [title, description])
}
