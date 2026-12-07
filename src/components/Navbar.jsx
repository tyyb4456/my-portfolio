import { useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const navLinks = ['About', 'Services', 'Skills', 'Projects']

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const ticking = useRef(false)

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (!menuOpen) setHidden(y > lastY.current && y > 100)
        lastY.current = y
        ticking.current = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl transition-transform duration-500 ease-out ${
        hidden ? '-translate-y-[180%]' : 'translate-y-0'
      }`}
    >
      <nav className="clay-sm relative flex justify-between items-center gap-4 px-5 py-3 md:px-6">
        {/* Logo */}
        <a href="#hero" className="text-xl font-black tracking-tight group cursor-pointer select-none">
          <span className="text-cream">tayyab</span>
          <span className="text-muted group-hover:text-cream transition-colors duration-300">.ai</span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1 clay-inset rounded-full px-2 py-1.5">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="block px-4 py-1.5 rounded-full text-sm font-bold text-muted hover:text-cream hover:bg-[var(--hover)] transition-colors duration-300"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Theme toggle + CTA + mobile menu */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden sm:inline-flex clay-btn px-5 py-2 text-sm"
          >
            Contact me
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="md:hidden clay-tile w-10 h-10 rounded-full text-muted hover:text-cream transition-colors duration-300"
          >
            <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden absolute top-[calc(100%+0.6rem)] left-0 right-0 clay p-3"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-2xl text-sm font-bold text-muted hover:text-cream hover:bg-[var(--hover)] transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-2xl text-sm font-bold text-cream hover:bg-[var(--hover)] transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </div>
  )
}
