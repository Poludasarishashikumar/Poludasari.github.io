import { useState } from 'react';

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey('fallback');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const mailtoBody = encodeURIComponent(
      `Hello Shashikumar,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`
    );
    const mailtoSubject = encodeURIComponent(subject.trim());
    window.location.href = `mailto:shashikumarpoludasari@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">06 // Get In Touch</span>
          <h2 className="section-title">Let&apos;s Build Something Impactful</h2>
          <p className="section-subtitle">
            Looking for a dedicated Software Engineer skilled in Ruby on Rails, React, and scalable
            B2B SaaS systems? Reach out directly.
          </p>
        </div>

        <div className="contact-grid">
          <div className="glass-card spotlight-card reveal">
            <h3>Direct Contact Channels</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              Feel free to email, call, or connect with me on GitHub. Click any copy button to
              quickly grab my details.
            </p>

            <div className="contact-info-list">
              <div className="contact-method-card">
                <div className="contact-method-left">
                  <div className="contact-icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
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
                  </div>
                  <div className="contact-details">
                    <span>Email Address</span>
                    <a href="mailto:shashikumarpoludasari@gmail.com">
                      shashikumarpoludasari@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  style={
                    copiedKey === 'email'
                      ? { color: 'var(--accent-emerald)', borderColor: 'var(--accent-emerald)' }
                      : undefined
                  }
                  onClick={() => handleCopy('email', 'shashikumarpoludasari@gmail.com')}
                >
                  {copiedKey === 'email' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="contact-method-card">
                <div className="contact-method-left">
                  <div className="contact-icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div className="contact-details">
                    <span>Phone / WhatsApp</span>
                    <a href="tel:+919392368349">+91 9392368349</a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  style={
                    copiedKey === 'phone'
                      ? { color: 'var(--accent-emerald)', borderColor: 'var(--accent-emerald)' }
                      : undefined
                  }
                  onClick={() => handleCopy('phone', '+919392368349')}
                >
                  {copiedKey === 'phone' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <div className="contact-method-card">
                <div className="contact-method-left">
                  <div className="contact-icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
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
                  </div>
                  <div className="contact-details">
                    <span>Location</span>
                    <p>Warangal, Telangana, India (506349)</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="https://github.com/Poludasarishashikumar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                GitHub Profile ↗
              </a>
              <a
                href="https://www.codechef.com/users/shashikumar268"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
              >
                CodeChef Profile ↗
              </a>
            </div>
          </div>

          <div className="glass-card spotlight-card reveal">
            <h3>Send a Direct Message</h3>
            <p style={{ color: 'var(--text-secondary)', margin: '8px 0 24px' }}>
              Fill out the form below to compose a pre-formatted email directly to my inbox.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="sender-name">Your Name</label>
                  <input
                    type="text"
                    id="sender-name"
                    className="form-control"
                    placeholder="e.g. Priya Sharma"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="sender-email">Your Email</label>
                  <input
                    type="email"
                    id="sender-email"
                    className="form-control"
                    placeholder="e.g. priya@company.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="sender-subject">Subject</label>
                <input
                  type="text"
                  id="sender-subject"
                  className="form-control"
                  placeholder="e.g. Software Engineer Opportunity (Ruby on Rails / React)"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label htmlFor="sender-message">Message</label>
                <textarea
                  id="sender-message"
                  className="form-control"
                  placeholder="Hi Shashikumar, we reviewed your portfolio and would love to connect regarding..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message via Email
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
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
