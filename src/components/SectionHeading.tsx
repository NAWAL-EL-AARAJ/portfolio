import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  id: string
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeading({ id, eyebrow, title, description, action }: Props) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">{eyebrow}</p>
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
