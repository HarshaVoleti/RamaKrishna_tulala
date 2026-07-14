import { profile } from '../data/content'
import { LinkedInIcon, MailIcon } from './Icons'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="footer-name">{profile.shortName}</p>
          <p className="footer-tagline">
            Open to healthcare AI, clinical research, medical writing, and digital health roles.
          </p>
        </div>
        <div className="footer-socials">
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <MailIcon width={18} height={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon width={18} height={18} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
