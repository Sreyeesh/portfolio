type StackTagsProps = {
  items: string[]
  /** Read by screen readers before the list, e.g. "ToucanTutoring tech stack". */
  label: string
}

/** A project's tech stack as a list of small chips that wrap on narrow screens. */
export function StackTags({ items, label }: StackTagsProps) {
  return (
    <ul aria-label={label} className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-surface px-2.5 py-1 text-[0.94rem]"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
