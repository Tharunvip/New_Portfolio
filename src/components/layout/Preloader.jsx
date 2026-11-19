import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/** Brief, elegant first-load animation. Skipped entirely for reduced motion. */
export default function Preloader({ onDone }) {
  const reduced = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const [done, setDone] = useState(reduced)

  useEffect(() => {
    if (reduced) {
      onDone?.()
      return
    }
    const exit = setTimeout(() => setLeaving(true), 850)
    const finish = setTimeout(() => {
      setDone(true)
      onDone?.()
    }, 1400)
    return () => {
      clearTimeout(exit)
      clearTimeout(finish)
    }
  }, [reduced, onDone])

  if (done) return null

  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <div className="preloader__inner">
        <div className="preloader__mark">
          <span>RT</span>
          <i />
        </div>
        <p className="preloader__label">Crafting the experience</p>
        <div className="preloader__track"><span /></div>
      </div>
    </div>
  )
}
