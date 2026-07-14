import { type FormEvent, useState } from 'react'
import { profile } from '../data/content'
import { LocationIcon, MailIcon, SendIcon } from './Icons'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = `Portfolio contact from ${name || 'website visitor'}`
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="content-grid contact-grid" id="contact">
      <div className="reveal contact-intro">
        <p className="section-label">Contact</p>
        <h3>Let's talk clinical AI, research, or roles.</h3>
        <p className="contact-copy">
          Open to remote roles, collaborations, and research opportunities across clinical AI, health
          informatics, and digital health.
        </p>
        <div className="contact-links">
          <a className="contact-link" href={`mailto:${profile.email}`}>
            <MailIcon width={18} height={18} />
            {profile.email}
          </a>
          <a className="contact-link" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
            <SendIcon width={18} height={18} />
            {profile.phone}
          </a>
          <span className="contact-link contact-link-static">
            <LocationIcon width={18} height={18} />
            {profile.location}
          </span>
        </div>
      </div>

      <div className="panel contact-box reveal">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What would you like to discuss?"
            />
          </label>
          <button type="submit" className="button primary contact-submit">
            Send message
            <SendIcon width={16} height={16} />
          </button>
          <p className="contact-note">Opens your email client with this message pre-filled.</p>
        </form>
      </div>
    </section>
  )
}
