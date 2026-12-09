import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Command, Menu, Moon, Sun, UserSearch, X } from 'lucide-react'
import { site } from '../data/site'
import { useApp } from '../hooks/AppContext'
import { Container } from './ui'

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['playground', 'Playground'],
  ['learning', 'Learning'],
  ['contact', 'Contact'],
]

function IconButton({ label, onClick, active, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      onClick={onClick}
      className={`grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition hover:text-fg ${active ? 'border-accent text-accent' : ''
        }`}
    >
      {children}
    </button>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme, recruiter, toggleRecruiter, setPaletteOpen } = useApp()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="font-mono text-sm font-semibold" onClick={() => setOpen(false)}>
          <span className="text-accent">&lt;</span>
          {site.name}
          <span className="text-accent"> /&gt;</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {links.map(([id, label]) => (
            <Link
              key={id}
              to={{ pathname: '/', hash: `#${id}` }}
              className="text-sm text-muted transition hover:text-fg"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <IconButton label="Command palette (Ctrl+K)" onClick={() => setPaletteOpen(true)}>
            <Command size={16} />
          </IconButton>
          <IconButton label="Recruiter mode" active={recruiter} onClick={toggleRecruiter}>
            <UserSearch size={16} />
          </IconButton>
          <IconButton label="Toggle theme" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </IconButton>
          <div className="md:hidden">
            <IconButton label="Menu" onClick={() => setOpen((o) => !o)}>
              {open ? <X size={16} /> : <Menu size={16} />}
            </IconButton>
          </div>
        </div>
      </Container>

      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-bg md:hidden">
          <Container className="flex flex-col py-3">
            {links.map(([id, label]) => (
              <Link
                key={id}
                to={{ pathname: '/', hash: `#${id}` }}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm text-muted hover:text-fg"
              >
                {label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}
