import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useApp } from './hooks/AppContext'
import { site } from './data/site'
import ScrollProgress from './components/ScrollProgress'
import CursorSpotlight from './components/CursorSpotlight'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import Terminal from './components/Terminal'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))

// Scroll to the #hash target after navigation, or to the top on a new page.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])
  return null
}

// Global shortcuts: Ctrl/Cmd+K opens the palette, ~ or ` opens the terminal.
function Shortcuts() {
  const { setPaletteOpen, setTerminalOpen } = useApp()
  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
        return
      }
      const tag = e.target?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable
      if (!typing && (e.key === '~' || e.key === '`')) {
        e.preventDefault()
        setTerminalOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setPaletteOpen, setTerminalOpen])
  return null
}

function seenIntro() {
  try {
    return window.sessionStorage.getItem('intro-seen') === '1'
  } catch {
    return true
  }
}

export default function App() {
  const reduced = useReducedMotion()
  const [showIntro, setShowIntro] = useState(() => site.showIntro && !seenIntro())
  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem('intro-seen', '1')
    } catch {
      /* ignore */
    }
    setShowIntro(false)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <AnimatePresence>{showIntro && !reduced && <Intro onDone={finishIntro} />}</AnimatePresence>
      <ScrollProgress />
      <CursorSpotlight />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
        Skip to content
      </a>
      <ScrollManager />
      <Shortcuts />
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<p className="p-10 text-center text-sm text-muted">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CommandPalette />
      <Terminal />
    </div>
  )
}
