import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const LINES = ['> booting portfolio…', '> loading projects…', '> compiling skills…', '> ready.']

// Short boot-sequence splash, shown once per browser session. Click, tap or any key skips it.
export default function Intro({ onDone }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= LINES.length) {
      const t = setTimeout(onDone, 350)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setCount((c) => c + 1), 330)
    return () => clearTimeout(t)
  }, [count, onDone])

  useEffect(() => {
    window.addEventListener('keydown', onDone)
    return () => window.removeEventListener('keydown', onDone)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.45 }}
      onClick={onDone}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="w-72 font-mono text-sm">
        {LINES.slice(0, count).map((l) => (
          <p key={l} className={l === '> ready.' ? 'text-accent' : 'text-muted'}>
            {l}
          </p>
        ))}
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent2"
            initial={{ width: '0%' }}
            animate={{ width: `${(count / LINES.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="mt-4 text-xs text-muted">Click or press any key to skip</p>
      </div>
    </motion.div>
  )
}
