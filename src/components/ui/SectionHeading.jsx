import Reveal from './Reveal'

export default function SectionHeading({ id, index, eyebrow, title, accent, description, align = 'left' }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <div className="section-heading__eyebrow">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 id={id} className="section-heading__title">
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </h2>
      {description && <p className="section-heading__description">{description}</p>}
    </Reveal>
  )
}
