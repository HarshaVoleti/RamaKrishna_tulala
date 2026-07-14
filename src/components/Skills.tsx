import { skillGroups } from '../data/content'

export function Skills() {
  return (
    <section className="section-block" id="skills">
      <div className="section-heading reveal">
        <p className="section-label">Skills & Tools</p>
        <h3>Where clinical rigor meets AI evaluation.</h3>
      </div>

      <div className="skill-rows">
        {skillGroups.map((group) => (
          <div className="skill-row reveal" key={group.title}>
            <h4>{group.title}</h4>
            <ul className="skill-tags">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
