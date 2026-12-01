import { useMemo, useState } from 'react'
import { ExternalLink, Github, Eye, Plus, ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import { notify } from '../../utils/links'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ProjectThumb from '../ui/ProjectThumb'
import Modal from '../ui/Modal'
import ActionButton from '../ui/ActionButton'

const filters = ['All', 'Mobile', 'Web']
const totalProjects = String(projects.length).padStart(2, '0')

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category.includes(filter))),
    [filter],
  )

  const placeholderLink = (label) => (
    <button className="project-link project-link--muted" onClick={() => notify(`Add the ${label} URL for this project in src/data/projects.js.`)}>
      <Plus size={14} /> {label} link
    </button>
  )

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects__heading-row">
          <SectionHeading
            id="projects-title"
            index="04"
            eyebrow="Featured Projects"
            title="Selected work,"
            accent="real execution."
            description="A collection of web, mobile, and full-stack projects — each one a step forward in building complete digital products."
          />
          <Reveal className="projects__filters" delay={120} role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? 'is-active' : ''}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
                <span>{item === 'All' ? projects.length : projects.filter((p) => p.category.includes(item)).length}</span>
              </button>
            ))}
          </Reveal>
        </div>

        <div className="projects__grid">
          {visible.map((project, i) => (
            <Reveal key={project.id} className="project-card" delay={(i % 3) * 90}>
              <div className="project-card__media">
                <ProjectThumb visual={project.visual} image={project.image} name={project.name} />
                <span className="project-card__number">{project.number} / {totalProjects}</span>
                <button className="project-card__expand" onClick={() => setSelected(project)} aria-label={`View details for ${project.name}`}>
                  <ArrowUpRight size={18} />
                </button>
              </div>
              <div className="project-card__content">
                <div className="project-card__cats">
                  {project.category.map((cat) => <span key={cat}>{cat}</span>)}
                </div>
                <h3>{project.name}</h3>
                <p className="project-card__tagline">{project.tagline}</p>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tech">
                  {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <div className="project-card__links">
                  <button className="project-link project-link--primary" onClick={() => setSelected(project)}>
                    <Eye size={15} /> View Details
                  </button>
                  {project.liveUrl ? (
                    <a className="project-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  ) : placeholderLink('Live Demo')}
                  {project.githubUrl ? (
                    <a className="project-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={15} /> GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects__foot" delay={120}>
          <p>More case studies and screenshots will be added as projects evolve.</p>
          <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Ask me about my work <ArrowUpRight size={15} />
          </a>
        </Reveal>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.number} / ${totalProjects} — ${selected.category.join(' · ')}` : ''}
        title={selected?.name || ''}
      >
        {selected && (
          <>
            <div className="modal__preview">
              <ProjectThumb visual={selected.visual} image={selected.image} name={selected.name} />
            </div>
            <p className="modal__description">{selected.description}</p>

            <h4>Key Features</h4>
            <ul className="modal__features">
              {selected.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>

            <h4>Technologies Used</h4>
            <div className="modal__tech">
              {selected.technologies.map((tech) => <span key={tech}>{tech}</span>)}
            </div>

            {selected.note && <p className="modal__note">{selected.note}</p>}

            <div className="modal__actions">
              {selected.liveUrl ? (
                <ActionButton href={selected.liveUrl} external icon={ExternalLink}>Live Demo</ActionButton>
              ) : placeholderLink('Live Demo')}
              {selected.githubUrl ? (
                <ActionButton href={selected.githubUrl} external variant="secondary" icon={Github}>GitHub</ActionButton>
              ) : null}
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}
