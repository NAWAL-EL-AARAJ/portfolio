import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, ExternalLink as ExternalIcon, Lock, Maximize2, Radio, Trophy, X } from 'lucide-react'
import { profile, projectFilters, type Project } from '../data/portfolio'
import { useLang } from '../i18n'
import { GithubIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

type Filter = (typeof projectFilters)[number]

function ProjectBadge({ badge }: { badge: NonNullable<Project['badge']> }) {
  const { t } = useLang()
  const live = badge === 'Live in production'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        live
          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
          : 'border border-neutral-300 text-neutral-800 dark:border-neutral-600 dark:text-neutral-200'
      }`}
    >
      {live ? <Radio size={12} aria-hidden="true" /> : <Trophy size={12} aria-hidden="true" />}
      {t.projects.badges[badge]}
    </span>
  )
}

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { t } = useLang()
  const size = compact ? 15 : 16
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.codeUrl && (
        <ExternalLink href={project.codeUrl} className="btn-secondary px-3 py-2" aria-label={t.projects.codeAria(project.title)}>
          <GithubIcon size={size} />
          {t.projects.code}
        </ExternalLink>
      )}
      {project.liveUrl && (
        <ExternalLink href={project.liveUrl} className="btn-primary px-3 py-2" aria-label={t.projects.liveAria(project.title)}>
          <ExternalIcon size={size} aria-hidden="true" />
          {t.projects.live}
        </ExternalLink>
      )}
      {!project.codeUrl && project.noLinkNote && (
        <span className="inline-flex items-center gap-1.5 text-sm text-neutral-600 dark:text-neutral-400">
          <Lock size={14} aria-hidden="true" />
          {project.noLinkNote}
        </span>
      )}
    </div>
  )
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t } = useLang()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-neutral-200 bg-white p-0 text-neutral-700 shadow-2xl backdrop:bg-neutral-950/50 backdrop:backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
    >
      {project && (
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-neutral-200 p-6 dark:border-neutral-800">
            <div>
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                {project.period}
                {project.context && <> · {project.context}</>}
              </p>
              <h3 id="project-modal-title" className="mt-1 text-xl font-bold sm:text-2xl">
                {project.title}
              </h3>
              {project.badge && (
                <div className="mt-3">
                  <ProjectBadge badge={project.badge} />
                </div>
              )}
            </div>
            <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label={t.projects.close} autoFocus>
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-y-auto p-6">
            <p className="font-medium text-neutral-900 dark:text-white">{project.pitch}</p>
            <div className="mt-4 space-y-3 leading-relaxed">
              {project.details.map((d) => (
                <p key={d.slice(0, 30)}>{d}</p>
              ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.common.technologies}>
              {project.tags.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </div>
          <div className="border-t border-neutral-200 p-6 dark:border-neutral-800">
            <ProjectLinks project={project} />
          </div>
        </div>
      )}
    </dialog>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t } = useLang()
  return (
    <article className="card group flex h-full flex-col p-6 transition-shadow duration-200 hover:shadow-lift">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
          {project.period} · {project.categories.map((cat) => t.projects.filters[cat]).join(' / ')}
        </p>
        {project.badge && <ProjectBadge badge={project.badge} />}
      </div>
      <h3 className="mt-3 text-lg font-bold leading-snug">
        <button
          type="button"
          onClick={onOpen}
          className="text-left transition-colors hover:text-accent-700 dark:hover:text-accent-400"
          aria-haspopup="dialog"
        >
          {project.title}
        </button>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">{project.pitch}</p>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed">
        {project.bullets.map((b) => (
          <li key={b.slice(0, 30)} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600 dark:bg-accent-400" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t.common.technologies}>
        {project.tags.map((t) => (
          <li key={t} className="tag">{t}</li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <ProjectLinks project={project} compact />
        <button type="button" onClick={onOpen} className="btn-ghost text-accent-700 dark:text-accent-400" aria-haspopup="dialog">
          <Maximize2 size={14} aria-hidden="true" />
          {t.projects.details}
          <span className="sr-only"> {t.projects.detailsAbout} {project.title}</span>
        </button>
      </div>
    </article>
  )
}

export function Projects() {
  const { c, t } = useLang()
  const projects = c.projects
  const [filter, setFilter] = useState<Filter>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = projects.find((p) => p.id === selectedId) ?? null
  const visible = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="projects"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <Reveal>
          <div role="group" aria-label={t.projects.filterGroup} className="mb-8 flex flex-wrap gap-2">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={filter === f ? 'chip-on' : 'chip-off'}
              >
                {t.projects.filters[f]}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {t.projects.shown(visible.length)}
        </p>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {visible.map((p) => (
              <m.li
                key={p.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0 } }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={p} onOpen={() => setSelectedId(p.id)} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>

        <Reveal className="mt-10 text-center">
          <ExternalLink href={profile.links.github} className="btn-ghost text-base text-accent-700 dark:text-accent-400">
            {t.projects.seeMore}
            <ArrowUpRight size={18} aria-hidden="true" />
          </ExternalLink>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={() => setSelectedId(null)} />
    </section>
  )
}
