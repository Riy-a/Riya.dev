import { SectionHeading } from '../components/SectionHeading'
import { skillGroups } from '../data/skills'

export function Skills() {
  return (
    <section className="section alt" id="skills">
      <SectionHeading
        index="03 / SKILLS"
        title="A practical engineering toolkit"
        lead="Focused across application development, enterprise systems, databases, automation, and dependable delivery."
      />
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-group" key={group.title}>
            <strong>{group.title}</strong>
            <div>
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
