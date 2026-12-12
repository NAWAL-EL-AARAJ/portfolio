import { Code2, Database, Globe2, Layout, Server, Sparkles, Users, Wrench, Cloud } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SkillKey } from '../data/portfolio'
import { useLang } from '../i18n'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<SkillKey, ReactNode> = {
  languages: <Code2 size={18} />,
  backend: <Server size={18} />,
  frontend: <Layout size={18} />,
  databases: <Database size={18} />,
  'data-ai': <Sparkles size={18} />,
  devops: <Cloud size={18} />,
  methods: <Wrench size={18} />,
  soft: <Users size={18} />,
}

export function Skills() {
  const { c, t } = useLang()
  const { skills, languages } = c
  return (
    <section id="skills" aria-labelledby="skills-title" className="section bg-neutral-50/70 dark:bg-neutral-900/40">
      <div className="container-page">
        <SectionHeading id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title} description={t.skills.description} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={(i % 4) * 0.04} className="h-full">
              <div className="card h-full p-5">
                <h3 className="mb-4 flex items-center gap-2.5 text-base font-bold">
                  <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-400">
                    {icons[g.key]}
                  </span>
                  {g.group}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="tag">{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <h3 className="mb-4 flex items-center gap-2.5 text-xl font-bold">
            <Globe2 size={20} aria-hidden="true" className="text-accent-700 dark:text-accent-400" />
            {t.skills.languages}
          </h3>
          <ul className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <li key={l.name} className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm shadow-soft dark:border-neutral-700 dark:bg-neutral-900">
                <span className="font-semibold text-neutral-900 dark:text-white">{l.name}</span>
                <span className="text-neutral-600 dark:text-neutral-400"> · {l.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
