import { publications } from '../data/content'

export function Publications() {
  return (
    <section className="section-block" id="publications">
      <div className="section-heading reveal">
        <p className="section-label">Research & Publications</p>
        <h3>Published research across three fields.</h3>
      </div>

      <ol className="pub-list">
        {publications.map((pub, i) => (
          <li className="pub-row reveal" key={pub.field}>
            <span className="pub-index">{String(i + 1).padStart(2, '0')}</span>
            <div className="pub-body">
              <h4>{pub.field}</h4>
              <p>{pub.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
