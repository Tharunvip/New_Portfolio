import { Github, Linkedin, Mail, ArrowUpRight, Globe } from 'lucide-react'
import { navItems, profile } from '../../data/profile'
import { handleLinkClick, scrollToSection } from '../../utils/links'

export default function Footer() {
  const { links, email } = profile

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
              <span className="brand__mark">{profile.monogram}<i /></span>
              <span className="brand__name"><strong>RAJENDRAN THARUN KUMAR</strong><small>DEVELOPER PORTFOLIO</small></span>
            </a>
            <p>Building digital experiences through code. Available for entry-level and junior software engineering opportunities.</p>
          </div>

          <div className="footer__col">
            <h3>Explore</h3>
            {navItems.slice(0, 4).map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}>{item.label}</a>
            ))}
          </div>

          <div className="footer__col">
            <h3>More</h3>
            {navItems.slice(4).map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); scrollToSection(item.id) }}>{item.label}</a>
            ))}
            <a href="./resume.pdf" target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          </div>

          <div className="footer__col">
            <h3>Connect</h3>
            <a href={`mailto:${email}`}><Mail size={14} /> {email}</a>
            <a href={links.github.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.github, e)}><Github size={14} /> GitHub</a>
            <a href={links.linkedin.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.linkedin, e)}><Linkedin size={14} /> LinkedIn</a>
            <a href={links.portfolio.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.portfolio, e)}><Globe size={14} /> Portfolio</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {profile.name}. Crafted with care.</p>
          <p className="footer__note">Designed & developed as a personal developer brand.</p>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home') }} className="footer__top-link">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
