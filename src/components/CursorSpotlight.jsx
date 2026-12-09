import { useEffect, useRef } from 'react'

// A soft accent-coloured glow that follows the mouse. Desktop only, skipped for reduced motion.
export default function CursorSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return undefined
    const el = ref.current
    const raf = { id: 0 }
    const onMove = (e) => {
      cancelAnimationFrame(raf.id)
      raf.id = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf.id)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <div ref={ref} className="spotlight" aria-hidden="true" />
}
