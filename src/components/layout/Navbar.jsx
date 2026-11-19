import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react'
import { navItems, profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { handleLinkClick, scrollToSection } from '../../utils/links'

const sectionIds = navItems.map((item) => item.id)

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const goTo = (event, id) => {
    event.preventDefault()
    setMenuOpen(false)
    scrollToSection(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar__inner container">
          <a className="brand" href="#home" onClick={(e) => goTo(e, 'home')} aria-label="Home">
            <span className="brand__mark">{profile.monogram}<i /></span>
            <span className="brand__name">
              <strong>RAJENDRAN THARUN KUMAR</strong>
              <small>DEVELOPER PORTFOLIO</small>
            </span>
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => goTo(e, item.id)}
                className={`navbar__link ${active === item.id ? 'is-active' : ''}`}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              className="icon-btn navbar__theme"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="navbar__cta" href="#contact" onClick={(e) => goTo(e, 'contact')}>
              Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              className="icon-btn navbar__toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => goTo(e, item.id)}
              style={{ '--i': i }}
              className={active === item.id ? 'is-active' : ''}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>{item.index}</span>
              {item.label}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a
            href={profile.links.github.url}
            onClick={(e) => handleLinkClick(profile.links.github, e)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
          >
            GitHub ↗
          </a>
          <span>{profile.email}</span>
        </div>
      </div>
    </>
  )
}
