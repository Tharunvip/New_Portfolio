import { Download, ExternalLink, FileText, Check, Maximize2 } from 'lucide-react'
import { profile } from '../../data/profile'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import ActionButton from '../ui/ActionButton'

export default function Resume() {
  return (
    <section id="resume" className="section resume" aria-labelledby="resume-title">
      <div className="container">
        <SectionHeading
          id="resume-title"
          index="05"
          eyebrow="Resume"
          title="My story,"
          accent="on one page."
          description="A concise snapshot of my background, technical skills, and selected projects."
        />

        <div className="resume__layout">
          <Reveal className="resume__info">
            <div className="resume__file-icon"><FileText size={30} strokeWidth={1.4} /></div>
            <span className="resume__file-type">PDF DOCUMENT</span>
            <h3>Resume — Rajendran Tharun Kumar</h3>
            <p>Java Full Stack Developer · Mobile App Developer · Software Developer</p>

            <ul className="resume__checks">
              <li><Check size={14} /> Education & technical background</li>
              <li><Check size={14} /> Technical skills by category</li>
              <li><Check size={14} /> Selected project highlights</li>
              <li><Check size={14} /> Contact information</li>
            </ul>

            <div className="resume__buttons">
              <ActionButton href={profile.resumeUrl} download icon={Download}>Download Resume</ActionButton>
              <ActionButton href={profile.resumeUrl} external variant="secondary" icon={ExternalLink}>View Resume</ActionButton>
            </div>

            <p className="resume__hint">
              Your uploaded resume powers the download, new-tab view and preview. Replace <code>public/resume.pdf</code> whenever you update it.
            </p>
          </Reveal>

          <Reveal className="resume__preview" delay={130}>
            <div className="resume__window">
              <div className="resume__window-bar">
                <span className="pt-dots"><i /><i /><i /></span>
                <span>resume.pdf — preview</span>
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open resume full screen"><Maximize2 size={14} /></a>
              </div>
              <div className="resume__frame">
                <iframe
                  src={`${profile.resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
                  title="Resume PDF preview"
                  loading="lazy"
                />
                <div className="resume__frame-fallback">
                  <FileText size={22} />
                  <span>Preview not rendering? <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Open the PDF</a></span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
