import { useEffect } from 'react';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal-overlay${isOpen ? ' open' : ''}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-modal-box">
        <div className="modal-toolbar">
          <h3>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            Shashikumar Poludasari — Official Resume
          </h3>
          <div className="modal-toolbar-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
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
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
              </svg>
              Print / Save PDF
            </button>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Close resume preview"
              onClick={onClose}
            >
              ✕
            </button>
          </div>
        </div>

        <div className="modal-body-scroll">
          <div className="resume-paper" id="printable-resume">
            <div className="rp-header">
              <h1>Shashikumar Poludasari</h1>
              <div className="rp-contact-bar">
                <span>📍 Warangal, Telangana state, India, 506349</span>
                <span>
                  ✉️ <a href="mailto:shashikumarpoludasari@gmail.com">shashikumarpoludasari@gmail.com</a>
                </span>
                <span>📞 +91 9392368349</span>
              </div>
            </div>

            <div className="rp-section">
              <div className="rp-section-title">Professional Summary</div>
              <p className="rp-summary">
                Software Engineer with 2+ years of experience building production applications with
                Ruby on Rails, React, JavaScript, REST APIs, MySQL and MongoDB. Delivered 15+
                functional areas for a multi-tenant B2B SaaS billing platform, covering contracts,
                invoices, subscriptions, billing terms, usage metering, payments, companies,
                products/services, transactions and account management. Experienced in end-to-end
                feature ownership across API development, database changes, frontend workflows,
                integrations, testing and production troubleshooting. Strong in OOP/MVC, Agile
                development, QA collaboration and code reviews.
              </p>
            </div>

            <div className="rp-section">
              <div className="rp-section-title">Technical Skills</div>
              <ul className="rp-skills-list">
                <li>
                  <strong>Languages</strong> — Ruby, JavaScript, SQL
                </li>
                <li>
                  <strong>Backend</strong> — Ruby on Rails, REST APIs, MVC, Object-Oriented Design
                </li>
                <li>
                  <strong>Frontend</strong> — React, JavaScript, HTML, CSS, Angular
                </li>
                <li>
                  <strong>Databases</strong> — MySQL, MongoDB, SQL, Schema Design
                </li>
                <li>
                  <strong>Engineering</strong> — API Design, Feature Development, Debugging, Git,
                  Jira, Code Reviews, Agile
                </li>
                <li>
                  <strong>Integrations</strong> — Stripe Payments, QuickBooks, REST Integrations
                </li>
              </ul>
            </div>

            <div className="rp-section">
              <div className="rp-section-title">Work Experience</div>

              <div className="rp-job">
                <div className="rp-job-head">
                  <div>
                    <strong>Vyshnavi Information Technology</strong>, <em>Software Engineer</em>
                  </div>
                  <div>01/2024 – 01/2026 | Bangalore</div>
                </div>
                <ul className="rp-bullets">
                  <li>
                    Developed and maintained production applications using Ruby on Rails, JavaScript
                    and MongoDB, supporting 10k+ monthly active users.
                  </li>
                  <li>
                    Worked on Account Console, a centralized multi-tenant B2B SaaS platform for
                    billing and account management across multiple customer companies and
                    products/services.
                  </li>
                  <li>
                    Delivered and supported 15+ functional areas, including contracts, invoices,
                    billing terms, companies, products/services, transactions, subscriptions, usage
                    tracking, payments, users, roles/permissions and invitations.
                  </li>
                  <li>
                    Built and maintained REST APIs and Rails MVC/OOP components, including backend
                    logic, database changes and frontend integrations.
                  </li>
                  <li>
                    Worked on contract-driven billing with retainer, usage-based and one-time
                    pricing, supporting invoice generation for complex customer agreements.
                  </li>
                  <li>
                    Implemented and maintained usage metering workflows used to track service
                    consumption for billing.
                  </li>
                  <li>
                    Worked with Stripe for payment processing and QuickBooks for accounting
                    synchronization.
                  </li>
                  <li>
                    Contributed to multi-tenant workflows for tenant/customer companies and data
                    isolation.
                  </li>
                  <li>
                    Worked on account management, user invitations, agency workflows and migration
                    from legacy modules toward the newer company-based architecture.
                  </li>
                  <li>
                    Collaborated with QA and product teams on testing, code reviews, Agile delivery,
                    debugging and production issue resolution.
                  </li>
                </ul>
              </div>

              <div className="rp-job">
                <div className="rp-job-head">
                  <div>
                    <strong>Vyshnavi Information Technology</strong>,{' '}
                    <em>Software Engineer Intern</em>
                  </div>
                  <div>02/2023 – 05/2023 | Bangalore</div>
                </div>
                <ul className="rp-bullets">
                  <li>
                    Built an end-to-end demo application using Ruby on Rails and Angular,
                    implementing production-style features and REST API integrations.
                  </li>
                  <li>
                    Assisted with bug fixes, testing, documentation and feature enhancements while
                    participating in Agile sprints.
                  </li>
                  <li>Contributed to 3 feature rollouts in 12 weeks.</li>
                </ul>
              </div>
            </div>

            <div className="rp-section">
              <div className="rp-section-title">Projects</div>

              <div className="rp-job">
                <div className="rp-job-head">
                  <div>
                    <strong>Account Console</strong>, <em>Ruby on Rails, MySQL/MongoDB</em>
                  </div>
                </div>
                <ul className="rp-bullets">
                  <li>
                    Multi-tenant B2B SaaS billing and account management platform supporting
                    contracts, invoicing, subscriptions, usage metering, payments, products/services
                    and customer account management. Integrated with Stripe for payment processing
                    and QuickBooks for accounting synchronization. Worked across AC2 modernization
                    and legacy module migration.
                  </li>
                </ul>
              </div>

              <div className="rp-job">
                <div className="rp-job-head">
                  <div>
                    <strong>Centralized Authentication Platform</strong>, <em>React</em>
                  </div>
                </div>
                <ul className="rp-bullets">
                  <li>Engineered passwordless SSO, enabling approximately 2× faster login.</li>
                  <li>
                    Built admin analytics for login activity across authentication methods and
                    applications.
                  </li>
                  <li>Resolved backend and frontend issues to improve platform stability.</li>
                </ul>
              </div>

              <div className="rp-job">
                <div className="rp-job-head">
                  <div>
                    <strong>Content Management System</strong>,{' '}
                    <em>Ruby on Rails, MongoDB, JavaScript</em>
                  </div>
                </div>
                <ul className="rp-bullets">
                  <li>
                    Implemented OpenAI integration, improving content creation speed by
                    approximately 40% for multiple clients.
                  </li>
                  <li>
                    Migrated deprecated gems to modern, secure Ruby gems, improving system
                    stability.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rp-section">
              <div className="rp-section-title">Education</div>
              <div className="rp-job-head">
                <div>
                  <strong>Balaji Institute of Technology and Sciences</strong>, <em>B-Tech</em>
                  <br />
                  <em>-Computer Science and Engineering</em> | <strong>CGPA 8.1/10</strong>
                </div>
                <div>2019 – 2023 | Warangal, Telangana</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
