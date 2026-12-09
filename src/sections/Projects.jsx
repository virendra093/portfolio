import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { allTech, projects } from '../data/projects'
import { Badge, Card, Section, StatusBadge } from '../components/ui'
import TiltCard from '../components/TiltCard'

export function ProjectCard({ project }) {
  return (
    <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Link
        to={`/projects/${project.slug}`}
        className="block h-full rounded-2xl focus-visible:outline-offset-4"
      >
        <TiltCard className="h-full">
        <Card className="flex h-full flex-col transition group-hover:border-accent">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <ArrowUpRight size={18} className="shrink-0 text-muted transition group-hover:text-accent" />
          </div>
          <p className="mt-2 text-sm text-muted">{project.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
          <div className="mt-auto pt-5">
            <StatusBadge status={project.status} />
          </div>
        </Card>
        </TiltCard>
      </Link>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.stack.includes(filter))),
    [filter],
  )

  return (
    <Section id="projects" eyebrow="Projects" title="Things I have built" intro="Each project has a case study: the problem, the design, the stack, what went wrong and what I learned.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
        {['All', ...allTech].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              filter === t ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-fg'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </motion.div>
    </Section>
  )
}
