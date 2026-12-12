import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useLang } from '../i18n'
import { CvLanguageSwitch, useCvForLang } from './CvLanguageSwitch'
import { CredlyIcon, GithubIcon, LinkedinIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'

export function SocialLinks({ size = 18 }: { size?: number }) {
  const { t } = useLang()
  const items = [
    { href: profile.links.github, label: 'GitHub', icon: <GithubIcon size={size} /> },
    { href: profile.links.linkedin, label: 'LinkedIn', icon: <LinkedinIcon size={size} /> },
    { href: profile.links.credly, label: 'Credly', icon: <CredlyIcon size={size} /> },
  ]
  return (
    <ul className="flex items-center gap-2">
      {items.map((i) => (
        <li key={i.label}>
          <ExternalLink href={i.href} className="icon-btn" aria-label={`${i.label} ${t.common.newTab}`} title={i.label}>
            {i.icon}
          </ExternalLink>
        </li>
      ))}
      <li>
        <a href={`mailto:${profile.email}`} className="icon-btn" aria-label={`${t.hero.email} ${profile.email}`} title={t.hero.email}>
          <Mail size={size} aria-hidden="true" />
        </a>
      </li>
    </ul>
  )
}

export function Hero() {
  const { c, t } = useLang()
  const [cv, setCv] = useCvForLang()
  return (
    <section id="top" aria-label={t.hero.introduction} className="relative overflow-hidden">
      {/* very soft accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-accent-50/70 to-transparent dark:from-accent-950/30"
      />
      <div className="container-page grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_auto] lg:gap-16 lg:pb-28 lg:pt-24">
        <div className="order-2 lg:order-1">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-200 bg-white px-3.5 py-1.5 text-sm font-medium text-accent-800 shadow-soft dark:border-accent-900 dark:bg-neutral-900 dark:text-accent-300">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {c.profile.availability}
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-3 font-display text-lg font-semibold text-accent-700 sm:text-xl dark:text-accent-400">{c.profile.title}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">{c.profile.tagline}</p>

          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-600 dark:text-neutral-400">
            <MapPin size={16} aria-hidden="true" className="text-neutral-500" />
            <span>{c.profile.location}</span>
            <span aria-hidden="true">·</span>
            <span>{c.profile.mobility}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <a href={cv.url} download={cv.fileName} className="btn-primary">
                <Download size={16} aria-hidden="true" />
                {t.hero.downloadCv}
                <span className="sr-only"> ({cv.label})</span>
              </a>
              <CvLanguageSwitch value={cv} onChange={setCv} />
            </div>
            <a href="#projects" className="btn-secondary">
              {t.hero.viewProjects}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <div className="order-1 mx-auto lg:order-2">
          <div className="rounded-full bg-gradient-to-br from-accent-200 via-white to-accent-100 p-1.5 shadow-lift dark:from-accent-800 dark:via-neutral-900 dark:to-accent-900">
            <div className="rounded-full bg-white p-1.5 dark:bg-neutral-950">
              <picture>
                <source srcSet={profile.photo} type="image/webp" />
                <img
                  src={profile.photoFallback}
                  alt={c.profile.photoAlt}
                  width={640}
                  height={640}
                  fetchPriority="high"
                  className="h-44 w-44 rounded-full object-cover object-top sm:h-56 sm:w-56 lg:h-72 lg:w-72"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
