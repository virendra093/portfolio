import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Github } from '../components/icons'
import { projects } from '../data/projects'
import { Badge, Button, Card, Container, StatusBadge } from '../components/ui'
import NotFound from './NotFound'

function List({ items }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

function Architecture({ layers }) {
  return (
    <div className="mt-4 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:flex-wrap">
      {layers.map((l, i) => (
        <div key={l} className="flex flex-col items-center gap-2 sm:flex-row">
          <div className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 text-center text-sm">{l}</div>
          {i < layers.length - 1 && <ArrowRight size={16} className="rotate-90 text-muted sm:rotate-0" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const nextProject = projects[(idx + 1) % projects.length]

  return (
    <Container className="max-w-4xl py-12">
      <Link to={{ pathname: '/', hash: '#projects' }} className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
        <ArrowLeft size={16} /> All projects
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-3 text-lg text-muted">{project.tagline}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.live ? (
          <Button href={project.live} external={project.live.startsWith('http')}>
            <ExternalLink size={16} /> Live demo
          </Button>
        ) : (
          <Button disabled>Live demo: coming soon</Button>
        )}
        {project.repo ? (
          <Button variant="secondary" href={project.repo} external>
            <Github size={16} /> Source code
          </Button>
        ) : (
          <Button variant="secondary" disabled>Source: coming soon</Button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <Badge key={t} tone="accent">{t}</Badge>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Card>
          <h2 className="font-semibold">The problem</h2>
          <p className="mt-2 text-sm text-muted">{project.problem}</p>
        </Card>
        <Card>
          <h2 className="font-semibold">The solution</h2>
          <p className="mt-2 text-sm text-muted">{project.solution}</p>
        </Card>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Key features</h2>
        <List items={project.features} />
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Architecture</h2>
        <Architecture layers={project.architecture} />
      </section>

      <section className="mt-10 grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-semibold">Challenges</h2>
          <List items={project.challenges} />
        </div>
        <div>
          <h2 className="text-xl font-semibold">What I learned</h2>
          <List items={project.learnings} />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Next steps</h2>
          <List items={project.next} />
        </div>
      </section>

      <div className="mt-14 border-t border-line pt-6">
        <p className="text-sm text-muted">Next project</p>
        <Link to={`/projects/${nextProject.slug}`} className="text-lg font-semibold text-accent hover:underline">
          {nextProject.title} →
        </Link>
      </div>
    </Container>
  )
}
