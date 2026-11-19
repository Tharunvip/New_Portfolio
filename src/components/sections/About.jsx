import { GraduationCap, MapPin, ArrowUpRight, Layers3 } from 'lucide-react'
import { education } from '../../data/education'
import { profile } from '../../data/profile'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          index="02"
          eyebrow="About Me"
          title="A developer who builds"
          accent="with purpose."
          description="Technical curiosity, practical execution, and a habit of learning something new with every project."
        />

        <div className="about__grid">
          <Reveal className="about__copy">
            <div className="about__quote-mark" aria-hidden="true">“</div>
            <p className="about__lead">
              I am a software developer with a background in <span className="text-gradient">Artificial Intelligence</span> and hands-on experience developing web and mobile applications.
            </p>
            <p>
              I work with technologies across frontend, backend, databases, and mobile development. I enjoy transforming ideas into practical applications, building user-friendly interfaces, developing backend functionality, and solving real-world technical problems.
            </p>
            <p>
              I am actively looking for opportunities where I can contribute my technical skills, learn from experienced developers, and grow as a software professional.
            </p>

            <div className="about__points">
              <div><span>01</span><p>User-focused interfaces with clean, responsive implementation.</p></div>
              <div><span>02</span><p>Backend functionality and data flows that actually solve the problem.</p></div>
              <div><span>03</span><p>Continuous learning across the full development stack.</p></div>
            </div>

            <a className="about__link" href="#contact">
              Let’s work together <ArrowUpRight size={16} />
            </a>
          </Reveal>

          <div className="about__cards">
            <Reveal delay={110} className="about-card">
              <span className="about-card__icon"><GraduationCap size={21} /></span>
              <span className="about-card__tag">EDUCATION</span>
              <h3>{education.degree}</h3>
              <p>{education.institution}</p>
              <span className="about-card__meta"><MapPin size={13} /> Puttur, India</span>
            </Reveal>

            <Reveal delay={180} className="about-card about-card--compact">
              <span className="about-card__icon about-card__icon--mint"><Layers3 size={21} /></span>
              <div>
                <strong>Based in {profile.location}</strong>
                <p>Interested in innovative teams and real-world projects.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
