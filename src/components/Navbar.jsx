import { useEffect, useRef, useState } from 'react'
import ThemeToggle from './ThemeToggle'

// Same order as the page.
const navLinks = [
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
]

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(null)
  const lastY = useRef(0)
  const ticking = useRef(false)
  const navRef = useRef(null)

  // Hide on scroll down, show on scroll up.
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

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), 'contact']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Close mobile menu on Escape or outside click.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    const onDown = (e) => { if (!navRef.current?.contains(e.target)) setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [menuOpen])

  const linkClass = (id) =>
    `block px-4 py-1.5 rounded-full text-sm font-bold transition-colors duration-300 ${
      active === id ? 'text-cream bg-[var(--hover)]' : 'text-muted hover:text-cream hover:bg-[var(--hover)]'
    }`

  return (
    <div
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl transition-transform duration-500 ease-out ${
        hidden ? '-translate-y-[180%]' : 'translate-y-0'
      }`}
    >
      <nav ref={navRef} aria-label="Main" className="clay-sm relative flex justify-between items-center gap-4 px-5 py-3 md:px-6">
        <a href="#hero" className="text-xl font-black tracking-tight text-cream select-none">
          Tayyab<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1 clay-inset rounded-full px-2 py-1.5">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={linkClass(link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="hidden sm:inline-flex clay-btn clay-btn-primary px-5 py-2 text-sm">
            Contact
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

        {menuOpen && (
          <div id="mobile-menu" className="md:hidden absolute top-[calc(100%+0.6rem)] left-0 right-0 clay p-3">
            <ul className="flex flex-col">
              {[...navLinks, { id: 'contact', label: 'Contact' }].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === link.id ? 'true' : undefined}
                    className={`block px-4 py-3 rounded-2xl text-base font-bold transition-colors duration-200 ${
                      active === link.id ? 'text-cream bg-[var(--hover)]' : 'text-muted hover:text-cream hover:bg-[var(--hover)]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </div>
  )
}
