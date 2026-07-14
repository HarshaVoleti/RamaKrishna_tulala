import ramkiOpenHands from '../assets/ramki_open_hands.png'
import { about } from '../data/content'

export function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-copy">
        <p className="section-label reveal">About</p>
        <h2 className="about-statement reveal">{about.heading}</h2>
        <p className="about-body reveal">{about.body}</p>
        <p className="about-keywords reveal">
          {about.keywords.map((keyword, i) => (
            <span key={keyword}>
              {keyword}
              {i < about.keywords.length - 1 && (
                <span className="dot-sep" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
      <figure className="about-portrait reveal">
        <img src={ramkiOpenHands} alt="Dr. Ramakrishna Tulala on hospital rounds" />
      </figure>
    </section>
  )
}
