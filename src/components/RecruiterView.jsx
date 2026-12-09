import { Link } from 'react-router-dom'
import { Download, Mail } from 'lucide-react'
import { Github, Linkedin } from './icons'
import { site } from '../data/site'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { Badge, Button, Card, Container, StatusBadge } from './ui'

// Compact, scannable view for recruiters (toggle in the navbar).
export default function RecruiterView() {
  return (
    <Container className="py-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Recruiter mode</p>
      <h1 className="mt-2 text-3xl font-bold">{site.name}</h1>
      <p className="mt-1 text-lg text-muted">{site.headline}</p>
      <p className="mt-1 text-sm text-muted">{site.location} · {site.availability}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={site.resume} download><Download size={16} /> Download resume</Button>
        <Button variant="secondary" href={`mailto:${site.email}`}><Mail size={16} /> Email</Button>
        <Button variant="secondary" href={site.social.linkedin} external><Linkedin size={16} /> LinkedIn</Button>
        <Button variant="secondary" href={site.social.github} external><Github size={16} /> GitHub</Button>
      </div>

      <h2 className="mt-12 text-xl font-semibold">Skills</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {skillGroups.map((g) => (
          <Card key={g.title}>
            <h3 className="text-sm font-semibold">{g.title}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <Badge key={s.name} tone={s.level === 'strong' ? 'accent' : 'default'}>{s.name}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-semibold">Projects</h2>
      <div className="mt-4 space-y-3">
        {projects.map((p) => (
          <Link key={p.slug} to={`/projects/${p.slug}`} className="block">
            <Card className="transition hover:border-accent">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">{p.title}</h3>
                <StatusBadge status={p.status} />
              </div>
              <p className="mt-1 text-sm text-muted">{p.tagline}</p>
              <p className="mt-2 font-mono text-xs text-muted">{p.stack.join(' · ')}</p>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  )
}
