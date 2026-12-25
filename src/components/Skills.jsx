import { skills } from "../data/profile";

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Toolbox</p>
            <h2>Skills that ship real products.</h2>
          </div>
          <p>I combine backend reliability with thoughtful, responsive interfaces.</p>
        </div>

        {/* Skill cards represent both technical areas and overall confidence in each tool. */}
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card reveal" style={{ "--delay": `${index * 45}ms` }} key={skill.name}>
              <div className="skill-card-head">
                <span>{skill.group}</span>
                <strong className="skill-level">
                  <span className="skill-level-default">{skill.level}%</span>
                  <span className="skill-level-hover">{Math.min(skill.level + 3, 100)}%</span>
                </strong>
              </div>
              <h3>{skill.name}</h3>
              <div className="skill-track">
                <span style={{ "--level": `${skill.level}%`, "--hover-level": `${Math.min(skill.level + 3, 100)}%` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
