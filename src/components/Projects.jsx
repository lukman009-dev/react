const projects = [
  {
    id: '01',
    name: 'LMS — Learning Management System',
    description:
      'A platform for managing courses, assignments, and student progress, with separate views for instructors and students.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://example.com',
  },
  {
    id: '02',
    name: 'GPS Tracking App',
    description:
      'Real-time location tracking for vehicles or assets, showing live positions on a map and movement history.',
    tech: ['React', 'Node.js', 'Socket.io', 'Maps API'],
    link: 'https://example.com',
  },
  {
    id: '03',
    name: 'Local Business Directory',
    description:
      'A searchable directory connecting local businesses with nearby customers, with listings, categories, and search.',
    tech: ['React', 'Express', 'MongoDB'],
    link: 'https://example.com',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <span className="section-tag">SHEET 04 — BUILDS</span>
        <h2>Projects</h2>
      </div>
      <div className="project-list">
        {projects.map((p) => (
          <a key={p.id} className="project-card" href={p.link} target="_blank" rel="noreferrer">
            <span className="project-index">{p.id}</span>
            <div className="project-body">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="chips">
                {p.tech.map((t) => (
                  <span key={t} className="chip chip-small">{t}</span>
                ))}
              </div>
            </div>
            <span className="project-arrow">↗</span>
          </a>
        ))}
      </div>
      <p className="project-note">
        Links currently point to a placeholder (example.com) — swap in your
        live demo or GitHub repo links.
      </p>
    </section>
  )
}
