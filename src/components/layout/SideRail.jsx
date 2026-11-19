import { Github, Linkedin, Mail, ArrowDown, MessageCircle } from 'lucide-react'
import { profile } from '../../data/profile'
import { handleLinkClick, openWhatsApp } from '../../utils/links'

/** Fixed vertical social rail, desktop only. */
export default function SideRail() {
  const { links, email } = profile

  return (
    <aside className="side-rail" aria-label="Quick social links">
      <div className="side-rail__stack">
        <a
          href={links.github.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => handleLinkClick(links.github, e)}
          aria-label="GitHub profile"
        ><Github size={16} /></a>
        <a
          href={links.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => handleLinkClick(links.linkedin, e)}
          aria-label="LinkedIn profile"
        ><Linkedin size={16} /></a>
        <a href={`mailto:${email}`} aria-label="Send email"><Mail size={16} /></a>
        <button onClick={openWhatsApp} aria-label="Chat on WhatsApp"><MessageCircle size={16} /></button>
      </div>
      <span className="side-rail__line" aria-hidden="true" />
      <a className="side-rail__scroll" href="#about" aria-label="Scroll to about section">
        <ArrowDown size={13} /> <span>SCROLL</span>
      </a>
    </aside>
  )
}
