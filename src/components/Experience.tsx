import { experience } from '../data/content'

export function Experience() {
  return (
    <section className="section-block" id="experience">
      <div className="section-heading reveal">
        <p className="section-label">Experience</p>
        <h3>Clinical training, in practice.</h3>
      </div>

      <ol className="timeline-rail">
        {experience.map((item) => (
          <li className="timeline-entry reveal" key={`${item.role}-${item.org}`}>
            <div className="timeline-marker" aria-hidden="true" />
            <div className="timeline-content">
              <div className="timeline-heading">
                <h4>{item.role}</h4>
                <span className="timeline-period">{item.period}</span>
              </div>
              <p className="timeline-org">
                {item.org} · {item.place}
              </p>
              <ul className="timeline-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
