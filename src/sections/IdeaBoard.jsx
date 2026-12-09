import { Lightbulb } from 'lucide-react'
import { ideas } from '../data/extras'
import { Button, Card, Section } from '../components/ui'
import { pitchIdea } from './pitchIdea'
import { Stagger, StaggerItem } from '../components/Reveal'

export default function IdeaBoard() {
  return (
    <Section
      id="ideas"
      eyebrow="Idea board"
      title="Things I would love to build"
      intro="Pick one to collaborate on, or pitch your own. Students, founders and fellow developers are welcome."
    >
      <Stagger className="grid gap-4 sm:grid-cols-2">
        {ideas.map((i) => (
          <StaggerItem key={i.title}>
          <Card className="flex h-full flex-col transition hover:-translate-y-1 hover:border-accent">
            <div className="flex items-center gap-2">
              <Lightbulb size={16} className="text-accent" />
              <h3 className="font-semibold">{i.title}</h3>
            </div>
            <p className="mt-2 text-sm text-muted">{i.text}</p>
            <div className="mt-4">
              <Button variant="secondary" onClick={() => pitchIdea(i.title)}>
                Pitch me yours
              </Button>
            </div>
          </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
