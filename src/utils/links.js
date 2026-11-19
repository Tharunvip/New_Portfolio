/**
 * Link + contact helpers. All placeholder links are handled centrally so
 * the UI never navigates to a fabricated or non-working destination.
 */
import { profile } from '../data/profile'

export const TOAST_EVENT = 'portfolio:toast'

export function notify(message, tone = 'info') {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message, tone } }))
}

export const PLACEHOLDER_NOTICE =
  'This detail is still a placeholder. Update it in src/data/profile.js to enable the live link.'

export function handleLinkClick(link, event) {
  if (!link?.configured) {
    event?.preventDefault()
    notify(PLACEHOLDER_NOTICE)
    return false
  }
  return true
}

/** Build a WhatsApp click-to-chat URL with a pre-filled professional message. */
export function getWhatsAppUrl(link = profile.links.whatsapp, message = profile.whatsappMessage) {
  if (!link?.configured || !link.number) return null
  const number = String(link.number).replace(/[^\d]/g, '')
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp() {
  const url = getWhatsAppUrl()
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer')
  } else {
    notify('Add your WhatsApp number (with +91 country code) in src/data/profile.js to enable one-click chat.')
  }
}

/** Build a mailto URL with recipient, subject and body pre-filled. */
export function getMailtoUrl({
  email = profile.email,
  subject = profile.emailSubject,
  body = profile.emailBody,
} = {}) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
