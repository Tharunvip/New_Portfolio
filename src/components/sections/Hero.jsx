import { useEffect, useState } from 'react'
import {
  Download,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  UserRound,
  MapPin,
  Sparkles,
  Check,
  Code2,
} from 'lucide-react'
import { profile } from '../../data/profile'
import { handleLinkClick, scrollToSection } from '../../utils/links'
import ActionButton from '../ui/ActionButton'
import Reveal from '../ui/Reveal'

function ProfileCard() {
  return (
    <div className="hero-card">
      <div className="hero-card__head">
        <span className="hero-card__dots"><i /><i /><i /></span>
        <span>profile.jsx</span>
        <Code2 size={13} />
      </div>
      <div className="hero-card__body">
        {profile.photoUrl ? (
          <img src={profile.photoUrl} alt={profile.name} className="hero-card__photo" />
        ) : (
          <div className="hero-card__placeholder" role="img" aria-label="Professional photo placeholder">
            <div className="hero-card__silhouette"><UserRound size={62} strokeWidth={1} /></div>
            <span className="hero-card__hint">YOUR PHOTO HERE</span>
          </div>
        )}
        <div className="hero-card__meta">
          <span className="hero-card__name">{profile.name}</span>
          <span className="hero-card__role">Software Developer</span>
          <span className="hero-card__location"><MapPin size={11} /> {profile.location}</span>
        </div>
      </div>
      <div className="hero-card__foot">
        <span><i className="dot dot--mint" /> Open to work</span>
        <span>Java · Flutter · React</span>
      </div>
    </div>
  )
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const { links } = profile

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 120)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--one" />
        <div className="hero__glow hero__glow--two" />
        <div className="hero__orb" />
      </div>

      <div className="container hero__layout">
        <div className="hero__content">
          <Reveal delay={60}>
            <div className="availability">
              <span className="availability__pulse" aria-hidden="true" />
              {profile.availabilityText}
              <span className="availability__sep" aria-hidden="true" />
              <span className="availability__year">2026</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="hero__hello"><span aria-hidden="true">—</span> Hello, I’m</p>
            <h1 id="hero-title" className="hero__name">
              RAJENDRAN<br />
              THARUN <span className="text-gradient">KUMAR</span>
            </h1>
          </Reveal>

          <Reveal delay={190}>
            <h2 className="hero__headline">{profile.headline}</h2>
            <p className="hero__roles">{profile.roleLine}<span className="hero__caret" aria-hidden="true" /></p>
          </Reveal>

          <Reveal delay={250}>
            <p className="hero__description">{profile.description}</p>
          </Reveal>

          <Reveal delay={310}>
            <div className="hero__actions">
              <ActionButton href={profile.resumeUrl} download icon={Download}>
                Download Resume
              </ActionButton>
              <ActionButton href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} variant="secondary" icon={ArrowRight}>
                Explore Projects
              </ActionButton>
              <ActionButton href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }} variant="ghost" icon={Mail}>
                Contact Me
              </ActionButton>
            </div>
          </Reveal>

          <Reveal delay={370}>
            <div className="hero__socials">
              <span className="hero__socials-label">FIND ME ON</span>
              <a href={links.github.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.github, e)} aria-label="GitHub profile">
                <Github size={17} /> GitHub
              </a>
              <a href={links.linkedin.url} target="_blank" rel="noopener noreferrer" onClick={(e) => handleLinkClick(links.linkedin, e)} aria-label="LinkedIn profile">
                <Linkedin size={17} /> LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Send an email">
                <Mail size={17} /> Email
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={220}>
          <div className={`hero__visual-inner ${loaded ? 'is-loaded' : ''}`}>
            <div className="hero__ring hero__ring--outer" aria-hidden="true" />
            <div className="hero__ring hero__ring--inner" aria-hidden="true" />
            <div className="hero__float hero__float--top">
              <span className="hero__float-icon"><Check size={13} /></span>
              <span><small>STATUS</small><strong>Available for opportunities</strong></span>
            </div>
            <ProfileCard />
            <div className="hero__float hero__float--bottom">
              <Sparkles size={15} />
              <span>Building <strong>web</strong> + <strong>mobile</strong> solutions</span>
            </div>
            <span className="hero__spark hero__spark--a" aria-hidden="true" />
            <span className="hero__spark hero__spark--b" aria-hidden="true" />
          </div>
        </Reveal>
      </div>

      <div className="container hero__stats" aria-label="Portfolio at a glance">
        {profile.stats.map((stat, i) => (
          <Reveal key={stat.label} className="hero__stat" delay={420 + i * 70}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </Reveal>
        ))}
        <Reveal className="hero__stat hero__stat--cta" delay={630}>
          <button onClick={() => scrollToSection('about')}>
            More about me <ArrowRight size={14} />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
