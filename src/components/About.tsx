import { useLang } from '../i18n'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  const { c, t } = useLang()
  const about = c.about
  return (
    <section id="about" aria-labelledby="about-title" className="section border-t border-neutral-100 dark:border-neutral-900">
      <div className="container-page">
        <SectionHeading id="about" eyebrow={t.about.eyebrow} title={t.about.title} />
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-4">
              {about.stats.map((s) => (
                <div key={s.label} className="card flex flex-col-reverse p-5 sm:p-6">
                  <dt className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-accent-700 sm:text-4xl dark:text-accent-400">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
