import type { ReactNode } from 'react'
import type { PageMeta } from '../content/pages'
import { useDocumentMeta } from '../lib/useDocumentMeta'

type PageProps = {
  /** Tab title and description, from src/content/pages.ts. */
  meta: PageMeta
  /** The page's single h1. */
  heading: string
  intro?: string
  /** Optional buttons or links shown under the intro, e.g. a call to action. */
  actions?: ReactNode
  children: ReactNode
}

/** Wrapper every page uses: sets the title and description, renders the h1. */
export function Page({ meta, heading, intro, actions, children }: PageProps) {
  useDocumentMeta(meta.title, meta.description)

  return (
    <>
      <header className="pb-16 sm:pb-24">
        <h1 className="text-[clamp(2.5rem,8vw,4.75rem)] leading-[1.02] font-extrabold tracking-tight [font-stretch:125%]">
          {heading}
        </h1>
        {intro && <p className="mt-5 max-w-[36rem] text-xl leading-snug text-muted sm:text-[1.375rem]">{intro}</p>}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </header>
      {children}
    </>
  )
}
