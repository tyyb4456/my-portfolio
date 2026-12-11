import { useEffect, useRef } from 'react'

/**
 * 3D tilt that follows the pointer. Writes --rx / --ry / --mx / --my
 * CSS variables on the element; the `.tilt` class in index.css turns
 * them into a perspective rotation and a moving highlight.
 * Skipped on touch devices and with reduced motion.
 */
export default function useTilt(max = 6) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    let raf = 0
    let px = 0.5
    let py = 0.5

    const apply = () => {
      raf = 0
      el.style.setProperty('--ry', `${(px - 0.5) * 2 * max}deg`)
      el.style.setProperty('--rx', `${(0.5 - py) * 2 * max}deg`)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      px = (e.clientX - r.left) / r.width
      py = (e.clientY - r.top) / r.height
      el.dataset.tilting = 'true'
      if (!raf) raf = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      px = 0.5
      py = 0.5
      delete el.dataset.tilting
      if (!raf) raf = requestAnimationFrame(apply)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [max])

  return ref
}
