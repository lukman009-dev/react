const contacts = [
  { label: 'Email', value: 'lukman@example.com', href: 'mailto:lukman@example.com' },
  { label: 'GitHub', value: 'github.com/lukmanmussa', href: 'https://example.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/lukmanmussa', href: 'https://example.com' },
]

export default function Contact() {
  return (
    <section id="contact" className="section section-contact">
      <div className="section-head">
        <span className="section-tag">SHEET 05 — CONTACT</span>
        <h2>Let's work together</h2>
      </div>
      <p className="contact-lead">
        Open to internships, freelance projects, and collaborations. Reach
        out through any of the channels below.
      </p>
      <div className="contact-grid">
        {contacts.map((c) => (
          <a key={c.label} className="contact-item" href={c.href} target="_blank" rel="noreferrer">
            <span className="contact-label">{c.label}</span>
            <span className="contact-value">{c.value}</span>
          </a>
        ))}
      </div>
      <p className="project-note">
        Placeholder contact details — replace with your real email and
        profile links.
      </p>
    </section>
  )
}
