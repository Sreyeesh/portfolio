import type { Service } from '../content/types'

type ServiceCardProps = {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <li className="rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900">{service.title}</h2>
      <p className="mt-2 text-gray-700">{service.description}</p>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-gray-700">
        {service.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </li>
  )
}
