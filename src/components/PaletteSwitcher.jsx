import { useEffect, useRef, useState } from 'react'
import { Check, Palette } from 'lucide-react'
import { palettes } from '../data/palettes'
import { useApp } from '../hooks/AppContext'

export default function PaletteSwitcher() {
  const { palette, setPalette } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Change colour palette"
        title="Change colour palette"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted transition hover:text-fg"
      >
        <Palette size={16} />
      </button>
      {open && (
        <div role="menu" aria-label="Colour palettes" className="absolute right-0 top-11 z-50 w-44 rounded-xl border border-line bg-surface p-1.5 shadow-2xl">
          {palettes.map((p) => (
            <button
              key={p.id}
              type="button"
              role="menuitemradio"
              aria-checked={palette === p.id}
              onClick={() => {
                setPalette(p.id)
                setOpen(false)
              }}
              className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm hover:bg-accent/10"
            >
              <span className="flex">
                <span className="h-4 w-4 rounded-full border border-line" style={{ background: p.swatch[0] }} />
                <span className="-ml-1.5 h-4 w-4 rounded-full border border-line" style={{ background: p.swatch[1] }} />
              </span>
              <span className="flex-1 text-left">{p.label}</span>
              {palette === p.id && <Check size={14} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
