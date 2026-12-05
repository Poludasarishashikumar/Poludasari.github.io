import { NAV_ITEMS } from '../data/portfolioData';

export default function ScrollSystem({ activeSection, scrollFraction, scrollY }) {
  const ringCircumference = 138;
  const strokeDashoffset = ringCircumference - scrollFraction * ringCircumference;

  return (
    <>
      {/* Top Laser Scroll Progress Indicator */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollFraction * 100}%` }}
      />

      {/* Unique Right-Side Floating Section Progress Rail */}
      <nav className="scroll-rail" aria-label="Quick section navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`rail-dot${activeSection === item.id ? ' active' : ''}`}
            data-label={item.railLabel}
            aria-label={item.label}
          />
        ))}
      </nav>

      {/* Floating Circular Progress Scroll-To-Top Button */}
      <button
        type="button"
        className={`scroll-top-btn${scrollY > 320 ? ' visible' : ''}`}
        aria-label="Scroll back to top"
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg className="scroll-ring-svg" viewBox="0 0 48 48">
          <circle
            className="scroll-ring-circle"
            cx="24"
            cy="24"
            r="22"
            style={{ strokeDashoffset }}
          />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      {/* Parallax Ambient Background Orbs */}
      <div className="ambient-bg" aria-hidden="true">
        <div
          className="ambient-orb orb-1"
          style={{ transform: `translate3d(0, ${scrollY * 0.08}px, 0)` }}
        />
        <div
          className="ambient-orb orb-2"
          style={{ transform: `translate3d(0, ${-scrollY * 0.06}px, 0)` }}
        />
        <div
          className="ambient-orb orb-3"
          style={{ transform: `translate3d(0, ${-scrollY * 0.04}px, 0)` }}
        />
      </div>
    </>
  );
}
