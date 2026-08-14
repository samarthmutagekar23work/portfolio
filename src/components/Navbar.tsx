'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react'
import TiltCard from './TiltCard'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Tech Stack', href: '/tech-stack' },
  { label: 'Connect', href: '/connect' },
  { label: 'About Me', href: '/about' },
]

export default function Navbar() {
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && theme === 'dark'
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/#')) return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="navbar-shell">
      <div className="navbar-container">
        <TiltCard className="navbar-bar" max={5}>
          <a href="/" className="navbar-logo" aria-label="Home">
            <span className="navbar-logo-mark">SM</span>
            <span className="navbar-mono">Samarth Mutagekar // DevOps</span>
          </a>

          <nav className="navbar-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`navbar-link ${isActive(link.href) ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <a href="/resume.pdf" className="navbar-btn navbar-btn-outline" target="_blank" rel="noopener noreferrer">
              Resume
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
            <a href="/connect" className="navbar-btn navbar-btn-primary">
              Hire Me
            </a>
            {mounted && (
              <button
                className="navbar-theme"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
              </button>
            )}
            <button
              className="navbar-burger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
            </button>
          </div>
        </TiltCard>

        <div className={`navbar-mobile ${menuOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" className="navbar-btn navbar-btn-outline" target="_blank" rel="noopener noreferrer">
            Resume
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </a>
          <a href="/connect" className="navbar-btn navbar-btn-primary" onClick={() => setMenuOpen(false)}>
            Hire Me
          </a>
        </div>
      </div>
    </header>
  )
}
