import type { Service } from '../content/types'

type ServiceItemProps = {
  service: Service
}

export function ServiceItem({ service }: ServiceItemProps) {
  return (
    <li className="border-t-2 border-ink pt-5">
      <h2 className="text-xl font-bold [font-stretch:112%]">{service.title}</h2>
      <p className="mt-2 text-muted">{service.description}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-key">
        {service.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </li>
  )
}
