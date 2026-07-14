import { achievements, leadership } from '../data/content'

export function Leadership() {
  return (
    <section className="leadership-grid" id="leadership">
      <div className="reveal">
        <p className="section-label">Leadership & Activities</p>
        <h3>Beyond the clinic.</h3>
        <ul className="leadership-list">
          {leadership.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="reveal">
        <p className="section-label">Achievements</p>
        <h3>Recognition along the way.</h3>
        <ul className="achievement-badges">
          {achievements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
