import { impactStats } from '../data/content'

export function Stats() {
  return (
    <section className="stat-strip reveal" aria-label="Career highlights">
      {impactStats.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
          <small>{stat.detail}</small>
        </div>
      ))}
    </section>
  )
}
