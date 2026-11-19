import { useRef, useState } from 'react'
import {
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  Globe,
  MapPin,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react'
import { profile } from '../../data/profile'
import { getMailtoUrl, handleLinkClick, openWhatsApp } from '../../utils/links'
import { isEmailConfigured, sendContactEmail, validateContactForm } from '../../utils/contact'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const initialValues = { name: '', email: '', subject: '', message: '', company: '' }

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const startedAt = useRef(Date.now())

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === 'loading') return

    // Spam protection: hidden honeypot + minimum human completion time.
    if (values.company.trim() || Date.now() - startedAt.current < 3000) {
      setStatus('error')
      setStatusMessage('That submission looked automated. Please review and try again.')
      return
    }

    const validationErrors = validateContactForm(values)
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      setStatus('error')
      setStatusMessage('Please check the highlighted fields.')
      return
    }

    setErrors({})

    // Honest fallback: open the visitor's email client, never claim it was sent.
    if (!isEmailConfigured) {
      setStatus('info')
      setStatusMessage(
        'Your email app will open with this message pre-filled. Please press send there. To enable in-page sending, configure EmailJS (see README.md).',
      )
      window.location.href = getMailtoUrl({
        subject: values.subject,
        body: `${values.message}\n\n—\n${values.name}\n${values.email}`,
      })
      return
    }

    setStatus('loading')
    setStatusMessage('')
    const result = await sendContactEmail(values)
    setStatus(result.ok ? 'success' : 'error')
    setStatusMessage(result.message)
    if (result.ok) setValues(initialValues)
  }

  const { links } = profile

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          index="06"
          eyebrow="Contact"
          title="Let’s build something"
          accent="meaningful."
          description="Have an opportunity, a project, or just a question? Reach out — I’d love to hear from you."
        />

        <div className="contact__layout">
          <Reveal className="contact__info">
            <p className="contact__intro">
              I’m currently looking for my next opportunity. The fastest way to reach me is email or WhatsApp.
            </p>

            <div className="contact__person">
              <span className="contact__avatar">
                {profile.photoUrl
                  ? <img src={profile.photoUrl} alt={profile.name} />
                  : profile.initials}
              </span>
              <div>
                <strong>{profile.name}</strong>
                <small>Software Developer</small>
              </div>
              <span className="contact__available"><i /> Available</span>
            </div>

            <div className="contact__methods">
              <a className="contact-method" href={`mailto:${profile.email}`}>
                <span className="contact-method__icon"><Mail size={18} /></span>
                <span><small>EMAIL</small><strong>{profile.email}</strong></span>
                <Send size={15} className="contact-method__arrow" />
              </a>
              <button className="contact-method" onClick={openWhatsApp}>
                <span className="contact-method__icon contact-method__icon--green"><MessageCircle size={18} /></span>
                <span><small>WHATSAPP</small><strong>Chat with me</strong></span>
                <Send size={15} className="contact-method__arrow" />
              </button>
              <div className="contact-method contact-method--static">
                <span className="contact-method__icon contact-method__icon--violet"><MapPin size={18} /></span>
                <span><small>LOCATION</small><strong>{profile.location}</strong></span>
              </div>
            </div>

            <div className="contact__socials">
              <span>ELSEWHERE</span>
              <div>
                <a href={links.github.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.github, e)} aria-label="GitHub"><Github size={17} /> GitHub</a>
                <a href={links.linkedin.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.linkedin, e)} aria-label="LinkedIn"><Linkedin size={17} /> LinkedIn</a>
                <a href={links.portfolio.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.portfolio, e)} aria-label="Portfolio"><Globe size={17} /> Portfolio</a>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={120}>
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="contact-form__head">
                <h3>Send a message</h3>
                <p>Fill in the details below and I’ll get back to you.</p>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={values.name}
                    onChange={onChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <span className="field__error" id="name-error">{errors.name}</span>}
                </div>
                <div className="field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={onChange}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <span className="field__error" id="email-error">{errors.email}</span>}
                </div>
              </div>

              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  value={values.subject}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <span className="field__error" id="subject-error">{errors.subject}</span>}
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about the opportunity or project…"
                  value={values.message}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <span className="field__error" id="message-error">{errors.message}</span>}
              </div>

              {/* Honeypot: hidden from humans, attractive to bots. */}
              <div className="field field--honeypot" aria-hidden="true">
                <label htmlFor="company">Company (leave blank)</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={onChange} />
              </div>

              <button className="contact-form__submit" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <><LoaderCircle size={17} className="spin" /> Sending…</>
                ) : (
                  <><Send size={17} /> Send Message</>
                )}
              </button>

              <div className="form-status" role="status" aria-live="polite" data-status={status}>
                {statusMessage && (
                  <p className={`form-status__msg form-status__msg--${status}`}>
                    {status === 'success' && <CheckCircle2 size={16} />}
                    {status === 'error' && <AlertCircle size={16} />}
                    {(status === 'info' || status === 'idle') && <Info size={16} />}
                    <span>{statusMessage}</span>
                  </p>
                )}
                {!isEmailConfigured && (
                  <p className="form-status__note">
                    In-page email delivery is not configured yet. Submitting opens your email app with the message pre-filled — no message is marked sent unless you send it there.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
