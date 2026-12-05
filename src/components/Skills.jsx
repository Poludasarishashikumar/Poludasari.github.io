import { useEffect, useRef, useState } from 'react';
import { SKILL_CATEGORIES, SKILL_FILTERS } from '../data/portfolioData';

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [barsVisible, setBarsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleCards =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((card) => card.category === activeFilter);

  return (
    <section id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">02 // Technical Arsenal</span>
          <h2 className="section-title">Skills &amp; Engineering Stack</h2>
          <p className="section-subtitle">
            Comprehensive expertise across backend engineering, modern frontend frameworks, database
            architecture, and enterprise integrations.
          </p>
        </div>

        <div className="skills-filter-bar reveal">
          {SKILL_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-btn${activeFilter === filter.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="skills-bento-grid">
          {visibleCards.map((card) => (
            <div key={card.id} className="skill-category-card spotlight-card reveal visible">
              <div className="skill-cat-header">
                <div className="skill-cat-icon">{card.icon}</div>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.subtitle}</p>
                </div>
              </div>
              <div className="skill-items-list">
                {card.bars.map((bar) => (
                  <div key={bar.name} className="skill-bar-item">
                    <div className="skill-bar-top">
                      <span>{bar.name}</span>
                      <span>{bar.percent}%</span>
                    </div>
                    <div className="skill-track">
                      <div
                        className="skill-fill"
                        style={{ width: barsVisible ? `${bar.percent}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="skill-tags-wrap">
                {card.tags.map((tag) => (
                  <span key={tag} className="skill-mini-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
