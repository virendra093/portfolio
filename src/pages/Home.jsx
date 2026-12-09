import { lazy, Suspense } from 'react'
import { useApp } from '../hooks/AppContext'
import { Section } from '../components/ui'
import RecruiterView from '../components/RecruiterView'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Learning from '../sections/Learning'
import CodingStats from '../sections/CodingStats'
import Experience from '../sections/Experience'
import BeyondCode from '../sections/BeyondCode'
import IdeaBoard from '../sections/IdeaBoard'
import Contact from '../sections/Contact'
import Marquee from '../components/Marquee'
import { allSkillNames } from '../data/skills'

// The playground is code-split: it only downloads when the section is rendered.
const Playground = lazy(() => import('../playground/Playground'))

export default function Home() {
  const { recruiter } = useApp()

  if (recruiter) {
    return (
      <>
        <RecruiterView />
        <Contact />
      </>
    )
  }

  return (
    <>
      <Hero />
      <Marquee items={allSkillNames} />
      <About />
      <Skills />
      <Projects />
      <Section
        id="playground"
        eyebrow="Playground"
        title="Java internals, visualised"
        intro="Interactive demos that show how common Java structures behave under the hood. Try the keys Aa and BB in the HashMap."
      >
        <Suspense fallback={<p className="text-sm text-muted">Loading playground…</p>}>
          <Playground />
        </Suspense>
      </Section>
      <Learning />
      <CodingStats />
      <Experience />
      <BeyondCode />
      <IdeaBoard />
      <Contact />
    </>
  )
}
