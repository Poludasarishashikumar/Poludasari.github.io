import { useEffect, useRef, useState } from 'react';
import { HERO_ROLES, METRICS } from '../data/portfolioData';

const FIRST_NAME = 'Shashikumar';
const LAST_NAME = 'Poludasari';

function AnimatedCounter({ count, suffix, started }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1300;
    const startTime = performance.now();
    let rafId;

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(count * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(count);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [count, started]);

  return (
    <div className="metric-value">
      {value}
      {suffix}
    </div>
  );
}

export default function Hero({ onOpenResume }) {
  const [typedFirst, setTypedFirst] = useState('');
  const [typedLast, setTypedLast] = useState('');
  const [nameDone, setNameDone] = useState(false);
  const [typedRole, setTypedRole] = useState(HERO_ROLES[0]);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const metricsRef = useRef(null);

  // Zero-Jitter Proper Name Typing Animation
  useEffect(() => {
    let fIdx = 0;
    let lIdx = 0;
    let timerId;

    const typeFullName = () => {
      if (fIdx < FIRST_NAME.length) {
        fIdx++;
        setTypedFirst(FIRST_NAME.slice(0, fIdx));
        timerId = setTimeout(typeFullName, 65);
      } else if (lIdx < LAST_NAME.length) {
        lIdx++;
        setTypedLast(LAST_NAME.slice(0, lIdx));
        timerId = setTimeout(typeFullName, 72);
      } else {
        timerId = setTimeout(() => setNameDone(true), 450);
      }
    };

    timerId = setTimeout(typeFullName, 220);
    return () => clearTimeout(timerId);
  }, []);

  // Seamless Role Typewriter once Name completes
  useEffect(() => {
    if (!nameDone) return;

    let roleIndex = 0;
    let charIndex = HERO_ROLES[0].length;
    let isDeleting = true;
    let timerId;

    const typeRoleLoop = () => {
      const currentPhrase = HERO_ROLES[roleIndex];
      if (isDeleting) {
        charIndex--;
        setTypedRole(currentPhrase.slice(0, charIndex));
      } else {
        charIndex++;
        setTypedRole(currentPhrase.slice(0, charIndex));
      }

      let delay = isDeleting ? 36 : 68;
      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 2100;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % HERO_ROLES.length;
        delay = 320;
      }

      timerId = setTimeout(typeRoleLoop, delay);
    };

    timerId = setTimeout(typeRoleLoop, 1400);
    return () => clearTimeout(timerId);
  }, [nameDone]);

  // Trigger Metric Counters when scrolled into view
  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column */}
          <div className="hero-content reveal visible">
            <div className="status-pill">
              <span className="status-dot" />
              <span>Available for Full-Stack &amp; Backend Engineering Roles</span>
            </div>

            <span className="hero-greeting">// Hello, World! I am</span>

            <h1 className="hero-title" aria-label="Shashikumar Poludasari">
              <span className="hero-title-reserve" aria-hidden="true">
                Shashikumar
                <br />
                <span className="gradient-text">Poludasari</span>
              </span>
              <span className="hero-title-live" aria-hidden="true">
                <span>{typedFirst}</span>
                {typedLast.length > 0 && <br />}
                <span className="gradient-text">{typedLast}</span>
                <span className={`typing-caret${nameDone ? ' hidden-caret' : ''}`} />
              </span>
            </h1>

            <div className="hero-role-wrapper">
              <span className="role-prefix">I engineer</span>
              <span className="typewriter-pill">
                <span className="typewriter-text">{typedRole}</span>
                <span className={`typing-caret${!nameDone ? ' hidden-caret' : ''}`} />
              </span>
            </div>

            <p className="hero-description">
              <strong>Software Engineer with 2+ years of experience</strong> building high-reliability
              production applications with{' '}
              <strong>Ruby on Rails, React, JavaScript, REST APIs, MySQL, and MongoDB</strong>.
              Delivered <strong>15+ functional areas</strong> for a multi-tenant B2B SaaS billing
              platform serving <strong>10k+ monthly active users</strong>.
            </p>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                Explore Projects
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
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <button type="button" className="btn btn-outline" onClick={onOpenResume}>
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                View / Print Resume
              </button>
              <a href="#contact" className="btn btn-outline">
                Let&apos;s Talk
              </a>
            </div>

            <div className="hero-quick-links">
              <a
                href="https://github.com/Poludasarishashikumar"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                <span>GitHub</span>
              </a>
              <a
                href="https://www.codechef.com/users/shashikumar268"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>CodeChef</span>
              </a>
              <a href="mailto:shashikumarpoludasari@gmail.com" className="social-pill">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>shashikumarpoludasari@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Right Column: Developer Showcase Card */}
          <div className="hero-visual reveal visible">
            <div className="developer-profile-card spotlight-card tilt-card">
              <div className="profile-header">
                <div className="avatar-wrapper">
                  <img
                    src="./img/avatar.jpg"
                    width="84"
                    height="84"
                    decoding="async"
                    fetchPriority="high"
                    alt="Shashikumar Poludasari"
                  />
                  <div className="verified-badge" title="Verified Engineer">
                    ✓
                  </div>
                </div>
                <div className="profile-meta">
                  <h3>Shashikumar Poludasari</h3>
                  <p>Full-Stack Software Engineer</p>
                  <span className="profile-location">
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
                    Warangal, Telangana / Bangalore, India
                  </span>
                </div>
              </div>

              <div className="code-window">
                <div className="code-header">
                  <div className="window-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <span className="code-filename">account_console_engineer.rb</span>
                </div>
                <div className="code-body">
                  <pre>
                    <code>
                      <span className="code-kw">class</span>{' '}
                      <span className="code-cls">SoftwareEngineer</span> &lt;{' '}
                      <span className="code-cls">ApplicationRecord</span>
                      {'\n  '}
                      <span className="code-kw">def</span> <span className="code-cls">profile</span>
                      {'\n    {\n      '}
                      <span className="code-sym">engineer:</span>{' '}
                      <span className="code-str">&quot;Shashikumar Poludasari&quot;</span>,
                      {'\n      '}
                      <span className="code-sym">experience:</span>{' '}
                      <span className="code-str">&quot;2+ Years Production SaaS&quot;</span>,
                      {'\n      '}
                      <span className="code-sym">stack:</span> [
                      <span className="code-str">&quot;Rails&quot;</span>,{' '}
                      <span className="code-str">&quot;React&quot;</span>,{' '}
                      <span className="code-str">&quot;MySQL&quot;</span>,{' '}
                      <span className="code-str">&quot;MongoDB&quot;</span>],
                      {'\n      '}
                      <span className="code-sym">integrations:</span> [
                      <span className="code-str">&quot;Stripe&quot;</span>,{' '}
                      <span className="code-str">&quot;QuickBooks&quot;</span>,{' '}
                      <span className="code-str">&quot;OpenAI&quot;</span>],
                      {'\n      '}
                      <span className="code-sym">scale:</span>{' '}
                      <span className="code-str">&quot;10,000+ Monthly Active Users&quot;</span>
                      {'\n    }\n  '}
                      <span className="code-kw">end</span>
                      {'\n'}
                      <span className="code-kw">end</span>
                    </code>
                  </pre>
                </div>
              </div>

              <div className="card-tech-tags">
                <span className="tech-pill">Ruby on Rails</span>
                <span className="tech-pill">React.js</span>
                <span className="tech-pill">REST APIs</span>
                <span className="tech-pill">MySQL &amp; MongoDB</span>
                <span className="tech-pill">Stripe &amp; QuickBooks</span>
                <span className="tech-pill">Multi-Tenant SaaS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Impact Metrics Bar */}
        <div className="metrics-bar reveal" ref={metricsRef}>
          <div className="metrics-grid">
            {METRICS.map((item) => (
              <div key={item.label} className="metric-card spotlight-card">
                <AnimatedCounter
                  count={item.count}
                  suffix={item.suffix}
                  started={metricsVisible}
                />
                <div className="metric-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
