interface Props {
  src?: string
  /** Shown when there is no logo image. */
  fallback: string
  size?: 'md' | 'lg'
}

/**
 * Organization logo (company or school) shown at its natural proportions in a white frame,
 * so wide wordmarks stay readable. Decorative: the name is always written next to it.
 */
export function OrgLogo({ src, fallback, size = 'lg' }: Props) {
  const h = size === 'lg' ? 'h-16' : 'h-14'
  return (
    <span
      aria-hidden="true"
      className={`${h} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-700 ${src ? '' : 'w-14'}`}
    >
      {src ? (
        <img src={src} alt="" height={112} loading="lazy" className="h-full w-auto max-w-[9rem] object-contain" />
      ) : (
        <span className="font-display text-xs font-bold tracking-wide text-neutral-900">{fallback}</span>
      )}
    </span>
  )
}
