import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { useApp } from '../hooks/AppContext'

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen, toggleTheme, toggleRecruiter, setTerminalOpen } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const go = (hash) => () => navigate({ pathname: '/', hash })
    return [
      ...[
        ['about', 'About'],
        ['skills', 'Skills'],
        ['projects', 'Projects'],
        ['playground', 'Playground'],
        ['learning', 'Learning log'],
        ['stats', 'Coding stats'],
        ['contact', 'Contact / Let\'s build together'],
      ].map(([id, label]) => ({ label: `Go to ${label}`, run: go(`#${id}`) })),
      ...projects.map((p) => ({ label: `Open project: ${p.title}`, run: () => navigate(`/projects/${p.slug}`) })),
      { label: 'Toggle light / dark theme', run: toggleTheme },
      { label: 'Toggle recruiter mode', run: toggleRecruiter },
      { label: 'Open terminal', run: () => setTerminalOpen(true) },
      { label: 'Download resume', run: () => window.open(site.resume, '_blank') },
      {
        label: 'Copy email address',
        run: () => navigator.clipboard?.writeText(site.email).catch(() => { }),
      },
      { label: 'Open GitHub', run: () => window.open(site.social.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', run: () => window.open(site.social.linkedin, '_blank', 'noopener') },
    ]
  }, [navigate, toggleTheme, toggleRecruiter, setTerminalOpen])

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (paletteOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 0)
      return () => clearTimeout(t)
    }
    return undefined
  }, [paletteOpen])

  if (!paletteOpen) return null

  const close = () => {
    setPaletteOpen(false)
    setQuery('')
    setCursor(0)
  }

  const run = (cmd) => {
    close()
    cmd?.run()
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => Math.min(c + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => Math.max(c - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(filtered[cursor])
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[15vh]" onMouseDown={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCursor(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Type a command…"
            aria-label="Search commands"
            className="w-full bg-transparent py-3.5 text-sm outline-none"
          />
        </div>
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matching command</li>}
          {filtered.map((c, i) => (
            <li key={c.label} role="option" aria-selected={i === cursor}>
              <button
                type="button"
                onClick={() => run(c)}
                onMouseEnter={() => setCursor(i)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm ${i === cursor ? 'bg-accent/15 text-accent' : 'text-fg'}`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
