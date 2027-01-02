import { SectionHeading } from '../components/SectionHeading'

export function About() {
  const interests = [
    'Backend Engineering',
    'Full-Stack Development',
    'System Design',
    'Debugging',
    'Data Structures & Algorithms',
    'AI & LLM Engineering',
  ]
  return (
    <section className="section" id="about">
      <SectionHeading
        index="01 / ABOUT"
        title="Engineering, with curiosity"
        lead="A career shaped by mathematics, practical debugging, and a growing interest in reliable software."
      />
      <div className="about-grid">
        <div className="about-copy">
          <p>
            I’m a software engineer who enjoys tracing a problem through the whole system—from the interface to the
            service, database, deployment layer, and the details that make an application dependable.
          </p>
          <p>
            I started as a Software Engineering Intern at Visa and now work there as a full-time engineer. I’m drawn to
            backend and full-stack engineering, where careful system understanding and debugging turn complex
            requirements into useful, maintainable software.
          </p>
          <p>
            Outside enterprise work, I build independent projects and keep developing my foundations in data structures,
            system design, and AI engineering.
          </p>
          <div className="education">
            <strong>Integrated M.Sc. in Mathematics and Computing</strong>
            <span>Birla Institute of Technology, Mesra · June 2025</span>
          </div>
        </div>
        <div>
          <h3 className="interest-title">What I’m building toward</h3>
          <div className="interest-list">
            {interests.map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
