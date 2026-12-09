import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Download, MapPin, Sparkles } from 'lucide-react'
import { Github, Linkedin } from '../components/icons'
import { site } from '../data/site'
import { Button, Container } from '../components/ui'
import Magnetic from '../components/Magnetic'

const chips = [
  { t: '@Entity', cls: '-top-5 -left-3', d: 0 },
  { t: 'SELECT *', cls: '-bottom-5 left-8', d: 1.2 },
  { t: '{ REST }', cls: 'top-12 -right-5', d: 0.6 },
  { t: 'List<T>', cls: '-bottom-4 -right-1', d: 1.8 },
]

// Cycles through the roles in site.roles with a slide animation.
function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % site.roles.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-9 overflow-hidden align-bottom sm:h-10" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.span
          key={site.roles[i]}
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -28, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="whitespace-nowrap text-xl font-semibold text-fg sm:text-2xl"
        >
          {site.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function TerminalCard() {
  const [line, setLine] = useState(0)
  const [chars, setChars] = useState(0)
  const lines = site.stackLines

  useEffect(() => {
    if (line >= lines.length) return undefined
    const t = setTimeout(
      () => {
        if (chars < lines[line].length) setChars((c) => c + 1)
        else {
          setLine((l) => l + 1)
          setChars(0)
        }
      },
      chars === 0 ? 350 : 28,
    )
    return () => clearTimeout(t)
  }, [line, chars, lines])

  return (
    <div className="relative w-full max-w-md">
      {chips.map((c) => (
        <span
          key={c.t}
          aria-hidden="true"
          style={{ animationDelay: `${c.d}s` }}
          className={`animate-float absolute z-10 hidden rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-xs text-accent shadow-lg sm:block ${c.cls}`}
        >
          {c.t}
        </span>
      ))}
      <div className="rounded-2xl border border-line bg-surface shadow-2xl shadow-accent/10">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-xs text-muted">stack.sh</span>
        </div>
        <div className="min-h-44 space-y-2 p-4 font-mono text-sm">
          <p className="text-muted">
            <span className="text-accent2">$</span> cat my-stack.txt
          </p>
          {lines.map((l, i) => {
            if (i > line) return null
            const text = i === line ? l.slice(0, chars) : l
            return (
              <p key={l}>
                {text}
                {i === line && <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-accent align-middle" />}
              </p>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="blob -left-20 top-0 h-80 w-80 bg-accent" aria-hidden="true" />
      <div className="blob -right-10 bottom-0 h-72 w-72 bg-accent2" style={{ animationDelay: '-6s' }} aria-hidden="true" />

      <Container className="relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted"
          >
            <Sparkles size={14} className="text-accent" /> {site.availability}
          </motion.p>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="inline-block">
              Hi, I&apos;m{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24, filter: 'blur(14px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="gradient-text inline-block"
            >
              {site.name}
            </motion.span>
          </h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-3">
            <RotatingRole />
          </motion.div>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-4 max-w-xl text-muted">
            {site.tagline}
          </motion.p>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
            <MapPin size={14} /> {site.location}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic>
              <Button href="#projects" className="btn-shine">
                View projects <ArrowDown size={16} />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="secondary" href={site.resume} download>
                <Download size={16} /> Resume
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="secondary" href="#contact">
                Let&apos;s build something
              </Button>
            </Magnetic>
          </motion.div>

          <div className="mt-8 flex items-center gap-4 text-muted">
            <a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-fg">
              <Github size={20} />
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-fg">
              <Linkedin size={20} />
            </a>
            <span className="text-xs">
              Press <kbd className="rounded border border-line px-1.5 py-0.5 font-mono">Ctrl</kbd> +{' '}
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono">K</kbd> to explore
            </span>
          </div>
        </div>

        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <TerminalCard />
        </motion.div>
      </Container>
    </section>
  )
}
