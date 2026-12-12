import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Award, Cloud, Network } from 'lucide-react'
import { badgeImages, certFilters, profile, type Certification } from '../data/portfolio'
import { useLang } from '../i18n'
import { CredlyIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'
import { SectionHeading } from './SectionHeading'

type Filter = (typeof certFilters)[number]

const issuerStyle: Record<Certification['issuerGroup'], { bg: string; fg: string; ring: string; icon: ReactNode; short: string }> = {
  AWS: { bg: 'bg-neutral-900 dark:bg-white', fg: 'text-white dark:text-neutral-900', ring: 'ring-neutral-200 dark:ring-neutral-700', icon: <Cloud size={22} />, short: 'AWS' },
  Cisco: { bg: 'bg-white dark:bg-neutral-900', fg: 'text-neutral-900 dark:text-white', ring: 'ring-neutral-900/80 dark:ring-white/80', icon: <Network size={22} />, short: 'CISCO' },
  Other: { bg: 'bg-neutral-100 dark:bg-neutral-800', fg: 'text-neutral-900 dark:text-white', ring: 'ring-neutral-300 dark:ring-neutral-600', icon: <Award size={22} />, short: 'CERT' },
}

function formatDate(iso: string, locale: string) {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(y, m - 1, d))
}

function Badge({ cert }: { cert: Certification }) {
  const img = badgeImages[cert.slug]
  if (img) {
    return <img src={img} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 shrink-0 object-contain" />
  }
  const s = issuerStyle[cert.issuerGroup]
  return (
    <div aria-hidden="true" className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl ring-2 ${s.bg} ${s.fg} ${s.ring}`}>
      {s.icon}
      <span className="mt-0.5 text-[9px] font-bold tracking-widest">{s.short}</span>
    </div>
  )
}

export function Certifications() {
  const { c: content, t } = useLang()
  const certifications = content.certifications
  const [filter, setFilter] = useState<Filter>('All')
  const sorted = [...certifications].sort((a, b) => (b.date || '0').localeCompare(a.date || '0'))
  const visible = filter === 'All' ? sorted : sorted.filter((c) => c.issuerGroup === filter)

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="certifications"
          eyebrow={t.certs.eyebrow}
          title={t.certs.title}
          description={t.certs.description}
          action={
            <ExternalLink href={profile.links.credly} className="btn-secondary">
              <CredlyIcon size={16} />
              {t.certs.viewAll}
              <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
          }
        />

        <div role="group" aria-label={t.certs.filterGroup} className="mb-8 flex flex-wrap gap-2">
          {certFilters.map((f) => {
            const count = f === 'All' ? certifications.length : certifications.filter((c) => c.issuerGroup === f).length
            return (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={filter === f ? 'chip-on' : 'chip-off'}>
                {t.certs.filters[f]} <span>({count})</span>
              </button>
            )
          })}
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => {
            const date = formatDate(c.date, t.certs.locale)
            return (
              <li key={c.slug} className="card flex items-center gap-4 p-4 sm:p-5">
                <Badge cert={c} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-[15px] font-semibold leading-snug text-neutral-900 dark:text-white">{c.name}</h3>
                  <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">
                    {c.issuer}
                    {date && (
                      <>
                        {' · '}
                        <time dateTime={c.date}>{date}</time>
                      </>
                    )}
                  </p>
                  <ExternalLink
                    href={c.verifyUrl || profile.links.credly}
                    className="mt-1.5 inline-flex items-center gap-1 text-sm font-medium text-accent-700 hover:underline dark:text-accent-400"
                    aria-label={t.certs.verifyAria(c.name)}
                  >
                    {t.certs.verify}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </ExternalLink>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
