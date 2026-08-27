const groups = [
  { label: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
  { label: 'Data', items: ['MongoDB', 'SQL'] },
  { label: 'Tools', items: ['Git', 'Tailwind CSS'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-head">
        <span className="section-tag">SHEET 03 — SPECIFICATION</span>
        <h2>Skills</h2>
      </div>
      <div className="skills-grid">
        {groups.map((g) => (
          <div key={g.label} className="skill-group">
            <span className="skill-group-label">{g.label}</span>
            <div className="chips">
              {g.items.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
