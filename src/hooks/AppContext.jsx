import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_PALETTE, palettes } from '../data/palettes'
import { readStorage, useLocalStorage } from './useLocalStorage'

const AppContext = createContext(null)

function initialTheme() {
  const saved = readStorage('theme', null)
  if (saved === 'light' || saved === 'dark') return saved
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'light'
  return 'dark'
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', initialTheme())
  const [savedPalette, setPalette] = useLocalStorage('palette', DEFAULT_PALETTE)
  const [recruiter, setRecruiter] = useLocalStorage('recruiter-mode', false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  const palette = palettes.some((p) => p.id === savedPalette) ? savedPalette : DEFAULT_PALETTE

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette)
  }, [palette])

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      palette,
      setPalette,
      cyclePalette: () =>
        setPalette((cur) => {
          const i = palettes.findIndex((p) => p.id === cur)
          return palettes[(i + 1) % palettes.length].id
        }),
      recruiter,
      toggleRecruiter: () => setRecruiter((r) => !r),
      paletteOpen,
      setPaletteOpen,
      terminalOpen,
      setTerminalOpen,
    }),
    [theme, palette, recruiter, paletteOpen, terminalOpen, setTheme, setPalette, setRecruiter],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
