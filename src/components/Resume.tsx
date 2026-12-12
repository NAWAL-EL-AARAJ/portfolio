import { Download, ExternalLink as ExternalIcon, FileText } from 'lucide-react'
import { profile } from '../data/portfolio'
import { ExternalLink } from './ExternalLink'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="section bg-neutral-50/70 dark:bg-neutral-900/40">
      <div className="container-page">
        <SectionHeading
          id="resume"
          eyebrow="Resume"
          title="Resume"
          description="Want the full picture? Preview or download my CV."
          action={
            <div className="flex flex-wrap gap-3">
              <a href={profile.cvUrl} download={profile.cvFileName} className="btn-primary">
                <Download size={16} aria-hidden="true" />
                Download CV (PDF)
              </a>
              <ExternalLink href={profile.cvUrl} className="btn-secondary">
                <ExternalIcon size={16} aria-hidden="true" />
                Open in new tab
              </ExternalLink>
            </div>
          }
        />

        <Reveal>
          {/* Desktop / tablet: inline preview */}
          <div className="card hidden overflow-hidden md:block">
            <object data={`${profile.cvUrl}#view=FitH`} type="application/pdf" aria-label="CV preview" className="h-[85vh] max-h-[1100px] w-full">
              <div className="flex flex-col items-center gap-4 p-12 text-center">
                <FileText size={40} aria-hidden="true" className="text-neutral-400" />
                <p>Your browser cannot display the PDF inline.</p>
                <ExternalLink href={profile.cvUrl} className="btn-primary">
                  Open the CV
                </ExternalLink>
              </div>
            </object>
          </div>

          {/* Mobile: PDF embeds are unreliable, show a link card instead */}
          <ExternalLink
            href={profile.cvUrl}
            className="card flex items-center gap-4 p-5 transition-shadow hover:shadow-lift md:hidden"
            aria-label="Open the CV PDF in a new tab"
          >
            <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-400">
              <FileText size={24} />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold text-neutral-900 dark:text-white">{profile.cvFileName}</span>
              <span className="block text-sm text-neutral-600 dark:text-neutral-400">Tap to view the PDF</span>
            </span>
          </ExternalLink>
        </Reveal>
      </div>
    </section>
  )
}
