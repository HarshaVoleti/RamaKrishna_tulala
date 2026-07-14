import ramkiCover from '../assets/ramki_16_9.png'
import ramkiProud from '../assets/ramki_proud.png'
import { profile } from '../data/content'
import { ArrowUpRightIcon, DownloadIcon } from './Icons'

export function Hero() {
  return (
    <section id="top">
      <figure className="hero-cover">
        <img src={ramkiCover} alt="Dr. Ramakrishna Tulala in a hospital corridor" />
        <figcaption>
          <span className="hero-cover-kicker">{profile.role}</span>
          <span className="hero-cover-name">{profile.shortName}</span>
        </figcaption>
      </figure>

      <div className="hero-grid">
        <div className="hero-copy reveal">
          <h1>
            A clinician&rsquo;s eye for medicine, a researcher&rsquo;s eye for <em>AI</em>.
          </h1>
          <p className="intro">{profile.intro}</p>
          <p className="hero-meta">{profile.meta}</p>

          <div className="hero-actions">
            <a className="button primary" href={`mailto:${profile.email}`}>
              Get in touch
              <ArrowUpRightIcon width={16} height={16} />
            </a>
            <a className="button secondary" href={profile.resumeUrl} download>
              <DownloadIcon width={16} height={16} />
              Download CV
            </a>
            <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              Connect on LinkedIn
              <ArrowUpRightIcon width={14} height={14} />
            </a>
          </div>
        </div>

        <div className="hero-portrait reveal">
          <div className="hero-portrait-shape" aria-hidden="true" />
          <figure>
            <img src={ramkiProud} alt="Dr. Ramakrishna Tulala portrait" />
          </figure>
          <span className="hero-portrait-badge">
            <span className="feature-badge-dot" />
            Open to remote roles
          </span>
        </div>
      </div>
    </section>
  )
}
