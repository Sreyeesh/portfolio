import type { SkillGroup } from '../content/types'

type SkillGroupsProps = {
  groups: SkillGroup[]
}

/** Skill groups side by side, each skill as a small chip. */
export function SkillGroups({ groups }: SkillGroupsProps) {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <div key={group.name} className="border-t-2 border-ink pt-4">
          <h3 className="font-bold [font-stretch:112%]">{group.name}</h3>
          <ul aria-label={group.name} className="mt-3 flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-line bg-surface px-2.5 py-1 text-[0.94rem]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
