import { useEffect, useState } from 'react'
import { cvs, type Cv } from '../data/portfolio'
import { useLang } from '../i18n'

/** Selected CV, defaulting to (and following) the site language. */
export function useCvForLang() {
  const { lang } = useLang()
  const pick = () => cvs.find((c) => c.lang === lang) ?? cvs[0]
  const [cv, setCv] = useState<Cv>(pick)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setCv(pick()), [lang])
  return [cv, setCv] as const
}

interface Props {
  value: Cv
  onChange: (cv: Cv) => void
  /** 'short' shows EN / FR, 'long' shows English / Français. */
  variant?: 'short' | 'long'
}

/** Segmented control to pick the CV language. */
export function CvLanguageSwitch({ value, onChange, variant = 'short' }: Props) {
  const { t } = useLang()
  return (
    <div role="group" aria-label={t.cv.group} className="inline-flex rounded-xl border border-neutral-300 bg-white p-1 dark:border-neutral-700 dark:bg-neutral-900">
      {cvs.map((cv) => {
        const active = cv.lang === value.lang
        return (
          <button
            key={cv.lang}
            type="button"
            lang={cv.lang}
            aria-pressed={active}
            aria-label={variant === 'short' ? t.cv.inLang[cv.lang] : undefined}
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
