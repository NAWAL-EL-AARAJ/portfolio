import { cvs, type Cv } from '../data/portfolio'

interface Props {
  value: Cv
  onChange: (cv: Cv) => void
  /** 'short' shows EN / FR, 'long' shows English / Français. */
  variant?: 'short' | 'long'
}

/** Segmented control to pick the CV language. */
export function CvLanguageSwitch({ value, onChange, variant = 'short' }: Props) {
  return (
    <div role="group" aria-label="CV language" className="inline-flex rounded-xl border border-neutral-300 bg-white p-1 dark:border-neutral-700 dark:bg-neutral-900">
      {cvs.map((cv) => {
        const active = cv.lang === value.lang
        return (
          <button
            key={cv.lang}
            type="button"
            lang={cv.lang}
            aria-pressed={active}
            aria-label={variant === 'short' ? `CV in ${cv.lang === 'en' ? 'English' : 'French'}` : undefined}
            onClick={() => onChange(cv)}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
              active
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            {variant === 'short' ? cv.short : cv.label}
          </button>
        )
      })}
    </div>
  )
}
