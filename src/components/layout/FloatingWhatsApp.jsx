import { MessageCircle } from 'lucide-react'
import { openWhatsApp } from '../../utils/links'

export default function FloatingWhatsApp() {
  return (
    <div className="floating-actions">
      <button
        className="fab fab--whatsapp"
        onClick={openWhatsApp}
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={21} aria-hidden="true" />
        <span className="fab__tooltip">Let’s chat on WhatsApp</span>
      </button>
    </div>
  )
}
