import type { ReactNode } from 'react'
import type { PageMeta } from '../content/pages'
import { useDocumentMeta } from '../lib/useDocumentMeta'

type PageProps = {
  /** Tab title and description, from src/content/pages.ts. */
  meta: PageMeta
  /** The page's single h1. */
  heading: string
  intro?: string
  children: ReactNode
}

/** Wrapper every page uses: sets the title and description, renders the h1. */
export function Page({ meta, heading, intro, children }: PageProps) {
  useDocumentMeta(meta.title, meta.description)

  return (
    <>
      <header className="pb-12">
        <h1 className="text-4xl font-extrabold tracking-tight [font-stretch:125%] sm:text-5xl">
          {heading}
        </h1>
        {intro && <p className="mt-4 max-w-[38rem] text-lg text-muted">{intro}</p>}
      </header>
      {children}
    </>
  )
}
