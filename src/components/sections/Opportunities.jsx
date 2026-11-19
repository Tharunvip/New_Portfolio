import { ArrowUpRight, BriefcaseBusiness, MapPin, Clock3 } from 'lucide-react'
import { targetRoles } from '../../data/profile'
import Reveal from '../ui/Reveal'
import ActionButton from '../ui/ActionButton'

export default function Opportunities() {
  return (
    <section id="opportunities" className="section opportunities" aria-labelledby="opportunities-title">
      <div className="container">
        <Reveal className="opportunities__panel">
          <div className="opportunities__glow" aria-hidden="true" />
          <div className="opportunities__top">
            <div>
              <div className="section-heading__eyebrow">
                <span className="section-heading__index">+ / CAREER</span>
                <span className="section-heading__rule" aria-hidden="true" />
                <span>Opportunities</span>
              </div>
              <h2 id="opportunities-title" className="opportunities__title">
                Open to <span className="text-gradient">New Opportunities</span>
              </h2>
              <p className="opportunities__desc">
                I am actively looking for exciting opportunities to start and grow my career in the IT industry. I am interested in working with innovative teams, contributing to real-world projects, and continuously expanding my technical knowledge.
              </p>
            </div>
            <div className="opportunities__status">
              <span className="opportunities__status-dot" aria-hidden="true" />
              <div><strong>Actively looking</strong><small>For junior & entry-level roles</small></div>
            </div>
          </div>

          <div className="opportunities__roles">
            {targetRoles.map((role, i) => (
              <div key={role} className="role-chip" style={{ '--i': i }}>
                <BriefcaseBusiness size={15} aria-hidden="true" />
                <span>{role}</span>
              </div>
            ))}
          </div>

          <div className="opportunities__bottom">
            <div className="opportunities__meta">
              <span><MapPin size={14} /> India</span>
              <span><Clock3 size={14} /> Available now</span>
            </div>
            <ActionButton href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} icon={ArrowUpRight}>
              Contact Me
            </ActionButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
