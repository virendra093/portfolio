import { beyondCode } from '../data/extras'
import { Card, Section } from '../components/ui'
import { Stagger, StaggerItem } from '../components/Reveal'

export default function BeyondCode() {
  return (
    <Section id="beyond" eyebrow="Beyond code" title="The person behind the commits">
      <Stagger className="grid gap-4 sm:grid-cols-2">
        {beyondCode.map((b) => (
          <StaggerItem key={b.title}>
          <Card className="h-full transition hover:-translate-y-1 hover:border-accent">
            <h3 className="font-semibold">{b.title}</h3>
            <p className="mt-2 text-sm text-muted">{b.text}</p>
          </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
