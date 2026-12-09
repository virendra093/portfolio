import { CheckCircle2 } from 'lucide-react'
import { site } from '../data/site'
import { Card, Section } from '../components/ui'

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="From zero coding background to building real systems">
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 text-muted lg:col-span-2">
          {site.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Card>
          <h3 className="font-semibold">What I value in a team</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {site.values.map((v) => (
              <li key={v} className="flex gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" />
                {v}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  )
}
