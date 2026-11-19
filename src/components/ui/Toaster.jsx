import { useEffect, useRef, useState } from 'react'
import { Info, X } from 'lucide-react'
import { TOAST_EVENT } from '../../utils/links'

/** Displays honest notices for placeholder links and configuration help. */
export default function Toaster() {
  const [toast, setToast] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const onToast = (event) => {
      const { message, tone } = event.detail || {}
      setToast({ message, tone })
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setToast(null), 5500)
    }
    window.addEventListener(TOAST_EVENT, onToast)
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast)
      clearTimeout(timerRef.current)
    }
  }, [])

  if (!toast) return null

  return (
    <div className="toast" role="status" aria-live="polite">
      <Info size={17} className="toast__icon" aria-hidden="true" />
      <span>{toast.message}</span>
      <button onClick={() => setToast(null)} aria-label="Dismiss notice">
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  )
}
