type InlineListProps = {
  items: string[]
  /** Read by screen readers before the list, e.g. "ToucanTutoring tech stack". */
  label: string
}

/** A real list for screen readers, shown as comma-separated text. */
export function InlineList({ items, label }: InlineListProps) {
  return (
    <ul aria-label={label} className="comma-list text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
