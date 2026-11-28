type TagListProps = {
  items: string[]
  /** Read by screen readers before the list, e.g. "Tech stack". */
  label: string
}

export function TagList({ items, label }: TagListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
