import { useEffect, useRef, useState } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
const EXIT_MS = 400

/**
 * Shared modal behaviour: keeps the dialog mounted during its exit
 * transition, locks page scroll, traps focus, closes on Escape and
 * restores focus to whatever opened it.
 *
 * Returns { rendered, shown, panelRef }:
 *  - rendered: whether to render the dialog at all
 *  - shown:    whether it should be in its "open" visual state
 */
export default function useModal(open, onClose) {
  const [rendered, setRendered] = useState(open)
  const [shown, setShown] = useState(false)
  const panelRef = useRef(null)

  // Mount immediately when opened (adjusting state during render is
  // React's recommended pattern for derived state like this).
  if (open && !rendered) setRendered(true)

  // Open: show on the frame after mount so the transition runs.
  // Close: hide, then unmount once the exit transition has finished.
  useEffect(() => {
    let raf1 = 0
    let raf2 = 0
    let t = 0
    if (open) {
      raf1 = requestAnimationFrame(() => { raf2 = requestAnimationFrame(() => setShown(true)) })
    } else {
      raf1 = requestAnimationFrame(() => setShown(false))
      t = setTimeout(() => setRendered(false), EXIT_MS)
    }
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      clearTimeout(t)
    }
  }, [open])

  // Scroll lock
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  // Focus trap + Escape
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const getFocusable = () => {
      const panel = panelRef.current
      return panel
        ? Array.from(panel.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null)
        : []
    }

    const raf = requestAnimationFrame(() => {
      ;(getFocusable()[0] || panelRef.current)?.focus()
    })

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const list = getFocusable()
      if (list.length === 0) {
        e.preventDefault()
        panelRef.current?.focus()
        return
      }
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open, onClose])

  return { rendered, shown, panelRef }
}
