import { ABOUT_HIGHLIGHTS, FUNCTIONAL_AREAS } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">01 // Professional Profile</span>
          <h2 className="section-title">End-to-End Feature Ownership</h2>
          <p className="section-subtitle">
            Architecting scalable multi-tenant B2B SaaS platforms, resilient APIs, and modern
            frontend experiences.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card spotlight-card about-narrative reveal">
            <h3>Building Production Systems That Scale</h3>
            <p>
              I am a <strong>Software Engineer with 2+ years of hands-on production experience</strong>{' '}
              designing, developing, and maintaining enterprise web applications using{' '}
              <strong>Ruby on Rails, React, JavaScript, REST APIs, MySQL, and MongoDB</strong>.
            </p>
            <p>
              At <strong>Vyshnavi Information Technology</strong>, I played a core engineering role
              on <strong>Account Console</strong> — a centralized multi-tenant B2B SaaS billing and
              account management platform. I delivered and supported{' '}
              <strong>15+ critical functional areas</strong> ranging from complex contract-driven
              billing and usage metering to third-party payment &amp; accounting integrations.
            </p>
            <p>
              I thrive on full-lifecycle feature ownership: designing clean OOP/MVC backend
              architectures, optimizing relational and document database schemas, integrating
              responsive frontend workflows, and collaborating closely with QA and product teams in
              Agile sprints.
            </p>

            <ul className="highlight-list">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <span className="check-icon">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card spotlight-card domains-card reveal">
            <h3>15+ B2B SaaS Functional Areas Delivered</h3>
            <p>
              Core functional modules engineered and maintained across the Account Console
              multi-tenant ecosystem:
            </p>

            <div className="domains-cloud">
              {FUNCTIONAL_AREAS.map((area) => (
                <div key={area.num} className="domain-chip">
                  <span>{area.num}</span> {area.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
