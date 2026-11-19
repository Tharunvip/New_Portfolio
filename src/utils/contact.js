/**
 * Contact delivery.
 * ------------------------------------------------------------------
 * Uses the EmailJS REST API with the PUBLIC key only (restricted by
 * allowed domain in EmailJS). No private keys exist in this repo.
 *
 * When EmailJS is not configured, the caller falls back to an explicit
 * mailto: flow. Success is ONLY reported after a confirmed 200 response.
 */

const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

export const emailConfig = {
  serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim(),
  templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim(),
  publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim(),
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL || 'tharunvip65@gmail.com').trim(),
}

export const isEmailConfigured = Boolean(
  emailConfig.serviceId && emailConfig.templateId && emailConfig.publicKey,
)

/** Basic, dependency-free validation with field-level errors. */
export function validateContactForm(values) {
  const errors = {}
  const name = (values.name || '').trim()
  const email = (values.email || '').trim()
  const subject = (values.subject || '').trim()
  const message = (values.message || '').trim()

  if (name.length < 2) errors.name = 'Please enter your full name.'
  else if (name.length > 80) errors.name = 'Name is too long.'

  if (!email) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email address.'

  if (!subject) errors.subject = 'Please add a subject.'
  else if (subject.length > 150) errors.subject = 'Subject is too long.'

  if (message.length < 10) errors.message = 'Please write at least 10 characters.'
  else if (message.length > 3000) errors.message = 'Message is too long.'

  return errors
}

/**
 * Sends the message through EmailJS.
 * @returns {Promise<{ok: boolean, message: string}>}
 */
export async function sendContactEmail(values) {
  if (!isEmailConfigured) {
    return { ok: false, message: 'Email delivery is not configured yet.' }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  try {
    const response = await fetch(EMAILJS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: emailConfig.serviceId,
        template_id: emailConfig.templateId,
        user_id: emailConfig.publicKey,
        template_params: {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          reply_to: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          to_email: emailConfig.contactEmail,
        },
      }),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      throw new Error(detail || `Email service responded with ${response.status}`)
    }

    return { ok: true, message: 'Your message has been sent. I’ll get back to you soon.' }
  } catch (error) {
    const message =
      error.name === 'AbortError'
        ? 'The request timed out. Please try again or email me directly.'
        : 'The message could not be sent. Please try again or email me directly.'
    return { ok: false, message }
  } finally {
    clearTimeout(timeout)
  }
}
