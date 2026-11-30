type StackTagsProps = {
  items: string[]
  /** Read by screen readers before the list, e.g. "ToucanTutoring tech stack". */
  label: string
  /** Optional: show only the first N items, plus a "+3" chip for the rest. */
  max?: number
}

const chipStyle = 'rounded-md border border-line bg-surface px-2.5 py-1 text-[0.94rem]'

/** A project's tech stack as a list of small chips that wrap on narrow screens. */
export function StackTags({ items, label, max = items.length }: StackTagsProps) {
  const shown = items.slice(0, max)
  const hiddenCount = items.length - shown.length

  return (
    <ul aria-label={label} className="mt-2 flex flex-wrap gap-2">
      {shown.map((item) => (
        <li key={item} className={chipStyle}>
          {item}
        </li>
      ))}
      {hiddenCount > 0 && (
        <li className={`${chipStyle} text-muted`}>
          <span aria-hidden="true">+{hiddenCount}</span>
          <span className="sr-only">and {hiddenCount} more</span>
        </li>
      )}
    </ul>
  )
}
