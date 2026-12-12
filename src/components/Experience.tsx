import { Briefcase, GraduationCap } from 'lucide-react'
import { useLang } from '../i18n'
import { OrgLogo } from './OrgLogo'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const { c, t } = useLang()
  const { experience, education } = c
  return (
    <section id="experience" aria-labelledby="experience-title" className="section bg-neutral-50/70 dark:bg-neutral-900/40">
      <div className="container-page">
        <SectionHeading id="experience" eyebrow={t.experience.eyebrow} title={t.experience.title} />

        <ol className="relative space-y-8 border-l-2 border-neutral-200 pl-6 sm:pl-10 dark:border-neutral-800">
          {experience.map((job, i) => (
            <li key={job.company} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent-700 bg-white sm:-left-[53px] dark:border-accent-400 dark:bg-neutral-950"
              >
                <Briefcase size={12} className="text-accent-700 dark:text-accent-400" />
              </span>
              <Reveal delay={i * 0.05}>
                <article className="card p-6 sm:p-8">
                  <div className="flex flex-col items-start gap-4 sm:flex-row">
                    <OrgLogo src={job.logo} fallback={job.initials ?? job.company.slice(0, 3)} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <h3 className="text-xl font-bold">{job.company}</h3>
                        <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                          <time>{job.period}</time> · {job.location}
                        </p>
                      </div>
                      <p className="mt-1 font-medium text-accent-700 dark:text-accent-400">{job.role}</p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {job.bullets.map((b) => (
                      <li key={b.slice(0, 30)} className="flex gap-3 leading-relaxed">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600 dark:bg-accent-400" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.common.technologies}>
                    {job.tags.map((t) => (
                      <li key={t} className="tag">{t}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-2.5 text-2xl font-bold">
              <GraduationCap size={24} aria-hidden="true" className="text-accent-700 dark:text-accent-400" />
              {t.experience.education}
            </h3>
          </Reveal>
          <ol className="grid gap-4 md:grid-cols-3">
            {education.map((e, i) => (
              <li key={e.degree}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="card h-full p-5 sm:p-6">
                    <OrgLogo src={e.logo} fallback={e.school.slice(0, 3)} size="md" />
                    <p className="mt-4 text-sm font-semibold text-accent-700 dark:text-accent-400">
                      {e.period}
                      {e.note && <span className="font-normal text-neutral-500 dark:text-neutral-400"> · {e.note}</span>}
                    </p>
                    <p className="mt-2 font-display font-semibold leading-snug text-neutral-900 dark:text-white">{e.degree}</p>
                    <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">{e.school}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
