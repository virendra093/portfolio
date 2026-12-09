import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { skillGroups } from '../data/skills'
import { projects } from '../data/projects'
import { useApp } from '../hooks/AppContext'

const WELCOME = ['Welcome to my terminal. Type "help" to see commands. Press Esc to close.']

export default function Terminal() {
  const { terminalOpen, setTerminalOpen, toggleTheme, toggleRecruiter } = useApp()
  const [lines, setLines] = useState(WELCOME)
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    if (terminalOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 0)
      return () => clearTimeout(t)
    }
    return undefined
  }, [terminalOpen])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [lines])

  if (!terminalOpen) return null

  function exec(raw) {
    const cmd = raw.trim().toLowerCase()
    const out = [`$ ${raw}`]
    switch (cmd) {
      case '':
        return setLines((l) => [...l, '$'])
      case 'help':
        out.push('Commands: whoami, skills, projects, contact, theme, recruiter, clear, exit')
        break
      case 'whoami':
        out.push(`${site.name}: ${site.headline}`, site.location)
        break
      case 'skills':
        skillGroups.forEach((g) => out.push(`${g.title}: ${g.items.map((s) => s.name).join(', ')}`))
        break
      case 'projects':
        projects.forEach((p) => out.push(`- ${p.title} [${p.status}] ${p.tagline}`))
        break
      case 'contact':
        out.push(`Email: ${site.email}`, `GitHub: ${site.social.github}`, `LinkedIn: ${site.social.linkedin}`)
        break
      case 'theme':
        toggleTheme()
        out.push('Theme toggled.')
        break
      case 'recruiter':
        toggleRecruiter()
        out.push('Recruiter mode toggled.')
        break
      case 'clear':
        return setLines([])
      case 'exit':
        return setTerminalOpen(false)
      default:
        out.push(`command not found: ${cmd}. Try "help".`)
    }
    setLines((l) => [...l, ...out])
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') setTerminalOpen(false)
    if (e.key === 'Enter') {
      exec(input)
      setInput('')
    }
  }

  return (
    <div
      role="dialog"
      aria-label="Terminal"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 shadow-2xl backdrop-blur"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-2 font-mono text-xs text-muted">
          <span>terminal</span>
          <button type="button" onClick={() => setTerminalOpen(false)} className="hover:text-fg" aria-label="Close terminal">
            close (Esc)
          </button>
        </div>
        <div className="max-h-56 overflow-y-auto font-mono text-sm" onClick={() => inputRef.current?.focus()}>
          {lines.map((l, i) => (
            <p key={i} className="whitespace-pre-wrap text-muted">{l}</p>
          ))}
          <div className="flex items-center gap-2 pb-3">
            <span className="text-accent2">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal input"
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent outline-none"
            />
          </div>
          <div ref={endRef} />
        </div>
      </div>
    </div>
  )
}
