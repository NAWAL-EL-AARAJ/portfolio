import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { content as contentEn, type Content } from './data/portfolio'
import { contentFr } from './data/portfolio.fr'
import { ui, type UiStrings } from './data/ui'

export type Lang = 'en' | 'fr'

interface LangContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  /** Portfolio content in the current language. */
  c: Content
  /** Interface labels in the current language. */
  t: UiStrings
}

const LangContext = createContext<LangContextValue | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    /* storage unavailable */
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('lang', l)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo<LangContextValue>(
    () => ({ lang, setLang, c: lang === 'fr' ? contentFr : contentEn, t: ui[lang] }),
    [lang, setLang],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = value.t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', value.t.meta.description)
  }, [lang, value])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
