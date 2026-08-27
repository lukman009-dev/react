const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function NavBar() {
  return (
    <header className="nav">
      <a href="#top" className="nav-mark">LM</a>
      <nav className="nav-links">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>{s.label}</a>
        ))}
      </nav>
    </header>
  )
}
