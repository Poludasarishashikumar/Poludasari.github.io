import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">04 // Featured Work</span>
          <h2 className="section-title">Production &amp; Technical Projects</h2>
          <p className="section-subtitle">
            Key production platforms and applications built across B2B SaaS billing, authentication,
            AI-powered CMS, and computer vision.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.title} className="project-card spotlight-card tilt-card reveal">
              <div>
                <div className="project-top-bar">
                  <span className={`project-category-badge ${project.badgeClass}`}>
                    {project.category}
                  </span>
                  <span className="project-impact-pill">{project.impact}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <ul className="project-features">
                  {project.features.map((feat, idx) => (
                    <li key={idx}>
                      <span>▹</span>
                      <div dangerouslySetInnerHTML={{ __html: feat }} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-footer">
                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="stack-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link.href}
                  target={project.link.external ? '_blank' : undefined}
                  rel={project.link.external ? 'noopener noreferrer' : undefined}
                  className="project-link"
                >
                  {project.link.label}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
