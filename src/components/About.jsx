export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-head">
        <span className="section-tag">SHEET 02 — ABOUT</span>
        <h2>Background</h2>
      </div>
      <div className="about-grid">
        <p>
          I'm currently in my second year of a Bachelor's degree in
          Information Technology, and I build full stack web applications
          alongside my studies. I like taking a real, everyday problem —
          tracking a vehicle, running a classroom, connecting a local shop
          with its customers — and shipping a working system for it, not
          just a mockup.
        </p>
        <div className="about-facts">
          <div className="fact">
            <span className="fact-label">Education</span>
            <span className="fact-value">B.Sc. Information Technology — Year 2</span>
          </div>
          <div className="fact">
            <span className="fact-label">Focus</span>
            <span className="fact-value">Full stack web development</span>
          </div>
          <div className="fact">
            <span className="fact-label">Approach</span>
            <span className="fact-value">Ship real, working systems</span>
          </div>
        </div>
      </div>
    </section>
  )
}
