import {
  LayoutTemplate,
  Server,
  Smartphone,
  Database,
  Wrench,
  ArrowUpRight,
} from 'lucide-react'
import { skillCategories } from '../../data/skills'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const icons = { LayoutTemplate, Server, Smartphone, Database, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="section__ambient" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow="Technical Skills"
          title="The toolkit behind"
          accent="the work."
          description="A cross-functional stack spanning interfaces, services, databases, and mobile — used to take ideas from concept to working software."
        />

        <div className="skills__grid">
          {skillCategories.map((category, i) => {
            const Icon = icons[category.icon] || LayoutTemplate
            return (
              <Reveal key={category.id} className={`skills-card skills-card--${category.id}`} delay={i * 80}>
                <div className="skills-card__top">
                  <span className="skills-card__icon"><Icon size={22} strokeWidth={1.7} /></span>
                  <span className="skills-card__num">0{i + 1}</span>
                </div>
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
                <div className="skills-card__tags">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
                <ArrowUpRight className="skills-card__corner" size={16} aria-hidden="true" />
              </Reveal>
            )
          })}
        </div>

        <Reveal className="skills__note" delay={180}>
          <span className="skills__note-mark" aria-hidden="true">↳</span>
          Continuously learning, practising, and expanding the stack with every project.
        </Reveal>
      </div>
    </section>
  )
}
