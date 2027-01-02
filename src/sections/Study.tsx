import { SectionHeading } from '../components/SectionHeading'
import { studyItems } from '../data/skills'

export function Study() {
  return (
    <section className="section" id="study">
      <SectionHeading
        index="04 / STUDY"
        title="Continuing the foundations"
        lead="Focused areas of ongoing study alongside professional software engineering work."
      />
      <div className="study-grid">
        {studyItems.map((item) => (
          <article className="study-card" key={item.title}>
            <span>{item.label}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
