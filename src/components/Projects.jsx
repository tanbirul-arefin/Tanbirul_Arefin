import { projects } from "../data/profile";

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects with purpose.</h2>
          </div>
          <a className="text-link" href="https://github.com/tanbirul-arefin" target="_blank" rel="noreferrer">
            View GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Project cards separate live previews, source links and technology labels. */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card reveal" style={{ "--delay": `${index * 60}ms` }} key={project.title}>
              <div className="project-top">
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className={`project-preview${project.cover ? " project-preview-cover" : ""}`}>
                {project.cover ? (
                  <img className="project-cover" src={project.cover} alt={`${project.title} homepage preview`} loading="lazy" />
                ) : (
                  <div className="preview-window" aria-hidden="true">
                    <div className="preview-bar"><i /><i /><i /></div>
                    <div className="preview-content">
                      <div className="preview-copy"><span /><span /><span /></div>
                      <div className="preview-art"><b /></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tech.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="project-actions">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live Demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      Source <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="projects-more">
          <a
            className="button button-primary"
            href="https://github.com/tanbirul-arefin"
            target="_blank"
            rel="noreferrer"
          >
            See More Projects <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
