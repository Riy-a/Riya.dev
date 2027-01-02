import { SectionHeading } from '../components/SectionHeading'
import { achievements } from '../data/skills'

export function Achievements() {
  return (
    <section className="section alt" id="achievements">
      <SectionHeading
        index="05 / ACHIEVEMENTS"
        title="Progress, made concrete"
        lead="Verified milestones from the work documented in this portfolio."
      />
      <div className="achievement-grid">
        {achievements.map((achievement) => (
          <article className="achievement-card" key={achievement.title}>
            <strong>{achievement.title}</strong>
            <p>{achievement.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
