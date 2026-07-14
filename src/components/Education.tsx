import { certifications, education } from '../data/content'

export function Education() {
  return (
    <section className="content-grid" id="education">
      <div className="reveal">
        <p className="section-label">Education</p>
        <h3>Six years of medical training.</h3>
        <ul className="education-list">
          {education.map((item) => (
            <li key={item.school}>
              <strong>{item.degree}</strong>
              <span>
                {item.school}
                {item.place ? ` · ${item.place}` : ''}
              </span>
              {item.period && <small>{item.period}</small>}
            </li>
          ))}
        </ul>
      </div>

      <div className="reveal">
        <p className="section-label">Certifications</p>
        <h3>Practical, hands-on training.</h3>
        <ul className="skill-tags">
          {certifications.map((cert) => (
            <li key={cert}>{cert}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
