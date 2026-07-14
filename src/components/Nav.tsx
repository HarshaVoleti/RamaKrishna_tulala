import { useEffect, useRef, useState } from 'react'
import { profile, navLinks } from '../data/content'
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'
import type { useTheme } from '../hooks/useTheme'

type NavProps = {
  themeState: ReturnType<typeof useTheme>
}

export function Nav({ themeState }: NavProps) {
  const { theme, toggleTheme } = themeState
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Measure the nav bar's own height (mobile dropdown excluded while closed) so
  // the hero cover below can be sized to exactly fill the rest of the viewport.
  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const measure = () => {
      if (menuOpen) return
      document.documentElement.style.setProperty('--nav-h', `${header.offsetHeight}px`)
    }

    measure()
    window.addEventListener('resize', measure)
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => {
      window.removeEventListener('resize', measure)
      observer.disconnect()
    }
  }, [scrolled, menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header ref={headerRef} className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <span className="nav-mark">{profile.initials}</span>
          <span className="nav-name">{profile.shortName}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="button primary nav-cv" href={profile.resumeUrl} download>
            <DownloadIcon width={16} height={16} />
            CV
          </a>
          <button
            type="button"
            className="nav-burger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={`nav-mobile ${menuOpen ? 'is-open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="button primary nav-mobile-cv"
          href={profile.resumeUrl}
          download
          onClick={() => setMenuOpen(false)}
        >
          <DownloadIcon width={16} height={16} />
          Download CV
        </a>
      </div>
    </header>
  )
}
