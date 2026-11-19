import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/** Subtle desktop-only cursor halo. Never shown for touch or reduced motion. */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    let frame = 0
    let targetX = -100
    let targetY = -100
    let ringX = -100
    let ringY = -100

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (dot) dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
    }

    const loop = () => {
      ringX += (targetX - ringX) * 0.16
      ringY += (targetY - ringY) * 0.16
      if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    const onOver = (event) => {
      const interactive = event.target.closest?.('a, button, input, textarea, [role="button"]')
      ring?.classList.toggle('is-hovering', Boolean(interactive))
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.documentElement.classList.add('has-custom-cursor')

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [reduced])

  if (reduced) return null

  return (
    <div className="cursor-layer" aria-hidden="true">
      <span ref={ringRef} className="cursor-ring" />
      <span ref={dotRef} className="cursor-dot" />
    </div>
  )
}
