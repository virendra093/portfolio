import { timeline } from '../data/extras'
import { motion } from 'framer-motion'
import { Badge, Section } from '../components/ui'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Journey" title="Education, experience & certifications">
      <div className="relative ml-3">
        <motion.span
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-accent to-line"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <ol className="space-y-8">
        {timeline.map((t) => (
          <li key={t.title} className="pl-6">
            <span className="absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-muted">{t.when}</span>
              <Badge tone="accent">{t.type}</Badge>
            </div>
            <h3 className="mt-1 font-semibold">{t.title}</h3>
            <p className="text-sm text-muted">{t.place}</p>
            <p className="mt-1 text-sm text-muted">{t.detail}</p>
          </li>
        ))}
        </ol>
      </div>
    </Section>
  )
}
