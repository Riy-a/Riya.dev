import { SectionHeading } from '../components/SectionHeading'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHeading
        index="02 / EXPERIENCE"
        title="Building across the stack"
        lead="Enterprise application engineering across development, deployment, databases, identity, and operational support."
      />
      <div className="experience-layout">
        <aside className="experience-summary">
          <strong>Visa</strong>
          <span>
            June 2025 — Present
            <br />
            Bengaluru, India
          </span>
        </aside>
        <div className="timeline">
          {experience.map((entry) => (
            <article className="experience-item" key={`${entry.title}-${entry.date}`}>
              <div className="experience-date">{entry.date}</div>
              <div className="experience-body">
                <div className="experience-meta-row">
                  <h3>{entry.title}</h3>
                  <span className={`status${entry.status === 'Ongoing' ? ' ongoing' : ''}`}>{entry.status}</span>
                </div>
                <div className="experience-place">{entry.place}</div>
                <p className={entry.title === 'Software Engineer' ? 'visa-description' : undefined}>
                  {entry.description}
                </p>
                <details>
                  <summary>{entry.detailsTitle}</summary>
                  {entry.workList ? (
                    <div className="work-list">
                      {entry.workList.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  ) : (
                    <ul>
                      {entry.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
