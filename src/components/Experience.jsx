import { education, experience } from "../data/profile";

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container experience-grid">
        {/* The timeline keeps work history chronological and easy to scan. */}
        <div className="experience-column reveal">
          <p className="eyebrow">Experience</p>
          <h2>Building, learning, leading.</h2>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-dot" />
                <div className="timeline-period">{item.period}</div>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* Education is intentionally separated so it remains concise on mobile. */}
        <aside className="education-column reveal reveal-delay" id="about">
          <p className="eyebrow">Education</p>
          <h2>Academic foundation.</h2>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card" key={item.degree}>
                <span className="education-period">{item.period}</span>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
                {item.detail && <strong>{item.detail}</strong>}
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
