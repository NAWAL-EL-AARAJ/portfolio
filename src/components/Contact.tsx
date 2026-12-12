import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useLang } from '../i18n'
import { CredlyIcon, GithubIcon, LinkedinIcon } from './BrandIcons'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID as string | undefined)?.trim()

type Status = 'idle' | 'sending' | 'sent' | 'error'

function CopyEmail() {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <button type="button" onClick={copy} className="icon-btn" aria-label={copied ? t.contact.copied : t.contact.copy} title={t.contact.copy}>
      {copied ? <Check size={16} aria-hidden="true" className="text-emerald-600" /> : <Copy size={16} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? t.contact.copiedSr : ''}
      </span>
    </button>
  )
}

export function Contact() {
  const { t } = useLang()
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(t.contact.subject(String(data.get('name'))))
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const channels = [
    { label: 'LinkedIn', value: 'nawal-el-aaraj', href: profile.links.linkedin, icon: <LinkedinIcon size={18} /> },
    { label: 'GitHub', value: 'NAWAL-EL-AARAJ', href: profile.links.github, icon: <GithubIcon size={18} /> },
    { label: 'Credly', value: t.contact.credlyValue, href: profile.links.credly, icon: <CredlyIcon size={18} /> },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-page">
        <SectionHeading
          id="contact"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <Reveal className="min-w-0 space-y-4">
            <div className="card flex items-center gap-4 p-5">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-400">
                <Mail size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{t.contact.email}</p>
                <a href={`mailto:${profile.email}`} className="block truncate font-semibold text-neutral-900 hover:text-accent-700 dark:text-white dark:hover:text-accent-400">
                  {profile.email}
                </a>
              </div>
              <CopyEmail />
            </div>

            {channels.map((c) => (
              <ExternalLink
                key={c.label}
                href={c.href}
                className="card group flex items-center gap-4 p-5 transition-shadow hover:shadow-lift"
                aria-label={`${c.label}: ${c.value} ${t.common.newTab}`}
              >
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                  {c.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-neutral-600 dark:text-neutral-400">{c.label}</span>
                  <span className="block truncate font-semibold text-neutral-900 dark:text-white">{c.value}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" className="text-neutral-400 transition-colors group-hover:text-accent-700 dark:group-hover:text-accent-400" />
              </ExternalLink>
            ))}
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    {t.contact.name}
                  </label>
                  <input id="name" name="name" type="text" required autoComplete="name" className="input" placeholder={t.contact.namePh} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-neutral-200">
                    {t.contact.email}
                  </label>
                  <input id="email" name="email" type="email" required autoComplete="email" className="input" placeholder={t.contact.emailPh} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-neutral-200">
                  {t.contact.message}
                </label>
                <textarea id="message" name="message" required rows={5} className="input resize-y" placeholder={t.contact.messagePh} />
              </div>
              {/* honeypot for Formspree spam filtering */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                  {status === 'sending' ? t.contact.sending : t.contact.send}
                </button>
                <p role="status" className="text-sm">
                  {status === 'sent' && <span className="text-emerald-700 dark:text-emerald-400">{t.contact.sent}</span>}
                  {status === 'error' && (
                    <span className="text-red-700 dark:text-red-400">
                      {t.contact.errorBefore}{' '}
                      <a className="underline" href={`mailto:${profile.email}`}>
                        {profile.email}
                      </a>
                      .
                    </span>
                  )}
                  {status === 'idle' && !FORMSPREE_ID && <span className="text-neutral-600 dark:text-neutral-400">{t.contact.mailtoHint}</span>}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
