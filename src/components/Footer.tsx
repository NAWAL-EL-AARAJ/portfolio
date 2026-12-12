import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useLang } from '../i18n'
import { SocialLinks } from './Hero'

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">© 2026 {profile.name} · {t.footer.builtWith}</p>
        <div className="flex items-center gap-2">
          <SocialLinks size={16} />
          <a href="#top" className="icon-btn ml-2" aria-label={t.common.backToTop} title={t.common.backToTop}>
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
