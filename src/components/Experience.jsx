import { useEffect, useRef, useState } from 'react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const timelineRef = useRef(null);
  const [fillPct, setFillPct] = useState(0);

  useEffect(() => {
    const updateTimeline = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.68;
      const progressed = triggerPoint - rect.top;
      const pct = Math.min(100, Math.max(0, (progressed / rect.height) * 100));
      setFillPct(pct);
    };

    window.addEventListener('scroll', updateTimeline, { passive: true });
    updateTimeline();
    return () => window.removeEventListener('scroll', updateTimeline);
  }, []);

  return (
    <section id="experience">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">03 // Career Journey</span>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            Proven track record of delivering enterprise SaaS features, billing systems, and
            full-stack modules in production.
          </p>
        </div>

        <div className="timeline-wrapper" ref={timelineRef}>
          <div className="timeline-track-bg" />
          <div className="timeline-track-fill" style={{ height: `${fillPct}%` }} />

          {EXPERIENCES.map((exp) => (
            <div key={`${exp.role}-${exp.period}`} className="timeline-item reveal">
              <div className="timeline-dot" />
              <div className="timeline-card spotlight-card">
                <div className="timeline-header">
                  <div className="role-info">
                    <h3>{exp.role}</h3>
                    <div className="company-name">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                      {exp.company}
                    </div>
                  </div>
                  <div className="timeline-meta">
                    <span className="date-badge">{exp.period}</span>
                    <span className="location-badge">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="experience-bullets">
                  {exp.bullets.map((html, idx) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: html }} />
                  ))}
                </ul>

                <div className="card-tech-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
