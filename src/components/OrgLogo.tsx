interface Props {
  src?: string
  /** Shown when there is no logo image. */
  fallback: string
  size?: 'md' | 'lg'
}

/** Square organization logo (company or school), LinkedIn-style. Decorative: the name is always written next to it. */
export function OrgLogo({ src, fallback, size = 'lg' }: Props) {
  const box = size === 'lg' ? 'h-14 w-14' : 'h-11 w-11'
  return (
    <span
      aria-hidden="true"
      className={`${box} flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-700`}
    >
      {src ? (
        <img src={src} alt="" width={128} height={128} loading="lazy" className="h-full w-full object-contain" />
      ) : (
        <span className="font-display text-xs font-bold tracking-wide text-neutral-900">{fallback}</span>
      )}
    </span>
  )
}
