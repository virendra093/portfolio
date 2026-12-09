import { ExternalLink } from 'lucide-react'
import { learningLog } from '../data/extras'
import { Card, Section, StatusBadge } from '../components/ui'
import { Stagger, StaggerItem } from '../components/Reveal'

export default function Learning() {
  return (
    <Section
      id="learning"
      eyebrow="Learning log"
      title="How I am levelling up"
      intro="Every topic I revise becomes notes, code and a small demo. This is the public trail."
    >
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {learningLog.map((t) => (
          <StaggerItem key={t.topic}>
          <Card className="h-full transition hover:-translate-y-1 hover:border-accent">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold">{t.topic}</h3>
              <StatusBadge status={t.status} />
            </div>
            <p className="mt-2 text-sm text-muted">{t.note}</p>
            {t.link && (
              <a
                href={t.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm text-accent hover:underline"
              >
                Notes & code <ExternalLink size={14} />
              </a>
            )}
          </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
