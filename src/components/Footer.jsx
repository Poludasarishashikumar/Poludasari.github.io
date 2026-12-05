export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="brand-logo">
            <div className="logo-badge">SP</div>
            <div className="brand-text">
              Shashikumar<span> Poludasari</span>
            </div>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} Shashikumar Poludasari. Crafted with React &amp; modern web
            standards.
          </p>
          <ul className="footer-links">
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
            <li>
              <a
                href="https://github.com/Poludasarishashikumar"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
