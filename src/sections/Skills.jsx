import { levelMeta, skillGroups } from '../data/skills'
import { motion } from 'framer-motion'
import { Card, Section } from '../components/ui'
import { Stagger, StaggerItem } from '../components/Reveal'

function Dots({ count }) {
  return (
    <span className="flex gap-1" aria-hidden="true">
      {[1, 2, 3].map((i) => (
        <span key={i} className="relative h-1.5 w-4 overflow-hidden rounded-full bg-line">
          {i <= count && (
            <motion.span
              className="absolute inset-0 origin-left rounded-full bg-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.15 }}
            />
          )}
        </span>
      ))}
    </span>
  )
}

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I work with"
      intro="Rated honestly: Strong means I can explain it in an interview, Working means I have built with it, Learning means I am actively practising."
    >
      <Stagger className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((g) => (
          <StaggerItem key={g.title}>
          <Card className="h-full">
            <h3 className="font-semibold">{g.title}</h3>
            <ul className="mt-4 divide-y divide-line">
              {g.items.map((s) => (
                <li key={s.name} className="flex items-center justify-between py-2.5 text-sm">
                  <span>{s.name}</span>
                  <span className="flex items-center gap-3 text-xs text-muted">
                    {levelMeta[s.level].label}
                    <Dots count={levelMeta[s.level].dots} />
                  </span>
                </li>
              ))}
            </ul>
          </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
