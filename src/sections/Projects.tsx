import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHeading
        index="03 / PROJECTS"
        title="Systems and applications"
        lead="A selection of internal engineering work and independent software projects. Internal Visa work is described safely without confidential architecture."
      />
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-tag-row">
              <div className="project-tags">
                <span className="project-kind">{project.kind}</span>
              </div>
              <div className="project-number">{project.number}</div>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <span className="project-status">{project.status}</span>
            <p className="project-description">{project.description}</p>
            <div className="tech-list">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
            <details>
              <summary>{project.detailSummary}</summary>
              <div className="project-detail">
                <strong>Problem.</strong> {project.detail.problem}
                <br />
                <strong>Contribution.</strong> {project.detail.contribution}
                <br />
                <strong>Challenge.</strong> {project.detail.challenge}
              </div>
            </details>
            {project.action && (
              <div className="project-actions">
                <a href={project.action.href} target="_blank" rel="noreferrer noopener">
                  {project.action.label}
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
