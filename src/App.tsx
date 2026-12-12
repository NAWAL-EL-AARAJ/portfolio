import { lazy, Suspense } from 'react'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { useTheme } from './hooks/useTheme'
import { useLang } from './i18n'

const Sections = lazy(() => import('./Sections'))
const Footer = lazy(() => import('./Sections').then((mod) => ({ default: mod.Footer })))

export default function App() {
  const { theme, toggle } = useTheme()
  const { t } = useLang()
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Sections />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
