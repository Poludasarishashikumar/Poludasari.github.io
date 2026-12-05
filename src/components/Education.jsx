export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">05 // Academic Foundation</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
          <p className="section-subtitle">
            Strong academic background in Computer Science and Engineering paired with continuous
            technical learning.
          </p>
        </div>

        <div className="education-grid">
          <div className="edu-card featured-edu spotlight-card reveal">
            <span className="edu-year">2019 – 2023</span>
            <h3 className="edu-degree">Bachelor of Technology (B-Tech)</h3>
            <p className="edu-school">
              <strong>Computer Science and Engineering</strong>
              <br />
              Balaji Institute of Technology and Sciences
              <br />
              Warangal, Telangana
            </p>
            <div className="edu-score">
              <span>★</span> CGPA: 8.1 / 10
            </div>
          </div>

          <div className="edu-card spotlight-card reveal">
            <span className="edu-year">2017 – 2019</span>
            <h3 className="edu-degree">Intermediate (MPC)</h3>
            <p className="edu-school">
              <strong>Mathematics, Physics &amp; Chemistry</strong>
              <br />
              Sri Chaitanya Junior College
              <br />
              Telangana, India
            </p>
            <div className="edu-score">
              <span>★</span> Aggregate: 87%
            </div>
          </div>

          <div className="edu-card spotlight-card reveal">
            <span className="edu-year">Certifications &amp; Community</span>
            <h3 className="edu-degree">Continuous Learning &amp; Leadership</h3>
            <p className="edu-school">
              • <strong>Core Java Certification</strong> — Completed 9-week intensive engineering
              course at KodNest.
              <br />• <strong>Swecha Technology For Society</strong> — Active GLUG Member promoting
              free &amp; open-source software.
              <br />• <strong>SSC (Secondary Education)</strong> — Kakatiya Brilliant Stars High
              School (93% Aggregate).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
