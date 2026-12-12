import { m } from 'framer-motion'
import type { ReactNode } from 'react'

/** Subtle fade-up on first scroll into view. Respects prefers-reduced-motion via MotionConfig. Uses the lightweight `m` component (LazyMotion in App). */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.45, ease: 'easeOut', delay }}
    >
      {children}
    </m.div>
  )
}
