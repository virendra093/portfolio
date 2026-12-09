import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>
}

export function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          )}
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <motion.span
            aria-hidden="true"
            className="mt-3 block h-1 rounded-full bg-gradient-to-r from-accent to-accent2"
            initial={{ width: 0 }}
            whileInView={{ width: 56 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          />
          {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
          <div className="mt-10">{children}</div>
        </motion.div>
      </Container>
    </section>
  )
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition active:scale-95 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
const variants = {
  primary: 'bg-accent text-on-accent hover:brightness-110 shadow-lg shadow-accent/20',
  secondary: 'border border-line bg-surface text-fg hover:border-accent',
  ghost: 'text-muted hover:text-fg',
}

export function Button({ variant = 'primary', href, to, external, className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }
  return <button className={cls} {...rest}>{children}</button>
}

export function Card({ className = '', children, ...rest }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface p-5 ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function Badge({ children, tone = 'default' }) {
  const tones = {
    default: 'border-line text-muted',
    accent: 'border-accent/40 text-accent',
    good: 'border-emerald-500/40 text-emerald-500',
    warn: 'border-amber-500/40 text-amber-500',
  }
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function StatusBadge({ status }) {
  const map = {
    live: ['Live', 'good'],
    'in-progress': ['In progress', 'warn'],
    planned: ['Planned', 'default'],
    done: ['Done', 'good'],
  }
  const [label, tone] = map[status] || [status, 'default']
  return <Badge tone={tone}>{label}</Badge>
}
