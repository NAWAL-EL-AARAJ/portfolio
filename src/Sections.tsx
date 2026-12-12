import { useEffect } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Resume } from './components/Resume'
import { Skills } from './components/Skills'

/** Everything below the hero. Loaded as a separate chunk so the first paint stays fast. */
export default function Sections() {
  // Sections arrive after the first render: honour a deep link such as /#projects.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Resume />
        <Contact />
      </MotionConfig>
    </LazyMotion>
  )
}

// Same chunk, rendered after <main> so the footer stays a page-level landmark.
export { Footer } from './components/Footer'
