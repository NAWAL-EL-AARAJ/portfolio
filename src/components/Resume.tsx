import { useState } from 'react'
import { Download, ExternalLink as ExternalIcon, FileText } from 'lucide-react'
import { cvs, type Cv } from '../data/portfolio'
import { CvLanguageSwitch } from './CvLanguageSwitch'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Resume() {
  const [cv, setCv] = useState<Cv>(cvs[0])

  return (
    <section id="resume" aria-labelledby="resume-title" className="section bg-neutral-50/70 dark:bg-neutral-900/40">
      <div className="container-page">
        <SectionHeading
          id="resume"
          eyebrow="Resume"
          title="Resume"
          description="Want the full picture? Preview or download my CV, available in English and French."
        />

        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <CvLanguageSwitch value={cv} onChange={setCv} variant="long" />
            <div className="flex flex-wrap gap-3">
              <a href={cv.url} download={cv.fileName} className="btn-primary">
                <Download size={16} aria-hidden="true" />
                Download CV (PDF)
                <span className="sr-only"> — {cv.label}</span>
              </a>
              <ExternalLink href={cv.url} className="btn-secondary">
                <ExternalIcon size={16} aria-hidden="true" />
                Open in new tab
                <span className="sr-only"> — {cv.label}</span>
              </ExternalLink>
            </div>
          </div>

          {/* Desktop / tablet: inline preview. `key` forces the viewer to reload when the language changes. */}
          <div className="card hidden overflow-hidden md:block">
            <object
              key={cv.lang}
              data={`${cv.url}#view=FitH`}
              type="application/pdf"
              aria-label={`CV preview (${cv.label})`}
              className="h-[85vh] max-h-[1100px] w-full"
            >
              <div className="flex flex-col items-center gap-4 p-12 text-center">
                <FileText size={40} aria-hidden="true" className="text-neutral-400" />
                <p>Your browser cannot display the PDF inline.</p>
                <ExternalLink href={cv.url} className="btn-primary">
                  Open the CV
                </ExternalLink>
              </div>
            </object>
          </div>

          {/* Mobile: PDF embeds are unreliable, show link cards instead */}
          <div className="grid gap-3 md:hidden">
            {cvs.map((c) => (
              <ExternalLink
                key={c.lang}
                href={c.url}
                className="card flex items-center gap-4 p-5 transition-shadow hover:shadow-lift"
                aria-label={`Open the ${c.label} CV (PDF) in a new tab`}
              >
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neutral-100 font-bold text-neutral-900 dark:bg-neutral-800 dark:text-white">
                  {c.short}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-neutral-900 dark:text-white">CV — {c.label}</span>
                  <span className="block text-sm text-neutral-600 dark:text-neutral-400">Tap to view the PDF</span>
                </span>
              </ExternalLink>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
