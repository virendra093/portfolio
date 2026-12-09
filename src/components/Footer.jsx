import { ArrowUp, Mail } from 'lucide-react'
import { Github, Linkedin } from './icons'
import { site } from '../data/site'
import { Container } from './ui'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          © {YEAR} {site.name}. Built with React and Tailwind CSS.
        </p>
        <div className="flex items-center gap-4 text-muted">
          <a href={site.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fg">
            <Github size={18} />
          </a>
          <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fg">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email" className="hover:text-fg">
            <Mail size={18} />
          </a>
          <a href="#top" aria-label="Back to top" className="hover:text-fg">
            <ArrowUp size={18} />
          </a>
        </div>
      </Container>
    </footer>
  )
}
