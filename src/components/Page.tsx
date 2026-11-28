import type { ReactNode } from 'react'
import { useDocumentMeta } from '../lib/useDocumentMeta'

type PageProps = {
  /** Browser tab title. */
  title: string
  /** Meta description for search results and link previews. */
  description: string
  /** The page's single h1. */
  heading: string
  intro?: string
  children: ReactNode
}

/** Wrapper every page uses: sets the title and description, renders the h1. */
export function Page({ title, description, heading, intro, children }: PageProps) {
  useDocumentMeta(title, description)

  return (
    <>
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {heading}
        </h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-gray-700">{intro}</p>}
      </header>
      {children}
    </>
  )
}
