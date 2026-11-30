import { useId } from 'react'
import type { Service } from '../content/types'
import { Icon } from './Icon'
import { TransitionLink } from './TransitionLink'

type ServiceItemProps = {
  service: Service
}

/** A service card: icon, what it is, what you get, and links to proof. */
export function ServiceItem({ service }: ServiceItemProps) {
  const { title, icon, description, deliverables, proof } = service
  // A unique id, so the proof list can be labelled by its "See it in" text.
  const proofId = useId()

  return (
    <li data-reveal="" className="flex flex-col rounded-lg border border-line bg-surface p-5 sm:p-6">
      <span className="flex size-11 items-center justify-center rounded-md bg-paper text-key-dark">
        <Icon name={icon} />
      </span>
      <h2 className="mt-4 text-xl font-bold [font-stretch:112%]">{title}</h2>
      <p className="mt-2 text-muted">{description}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-key">
        {deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* mt-auto pushes the proof row to the bottom, so it lines up across cards. */}
      <div className="mt-auto pt-6">
        <p
          id={proofId}
          className="border-t border-line pt-4 text-sm font-semibold text-muted"
        >
          See it in
        </p>
        <ul aria-labelledby={proofId} className="mt-2 flex flex-wrap gap-2">
          {proof.map((item) => (
            <li key={item.to}>
              <TransitionLink
                to={item.to}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-line px-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-key active:scale-95"
              >
                {item.label}
                <span aria-hidden="true" className="text-key-dark">
                  →
                </span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}
