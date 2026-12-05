import { useCallback, useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import ParticleCanvas from './components/ParticleCanvas';
import ScrollSystem from './components/ScrollSystem';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('sp_portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    return saved;
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollState, setScrollState] = useState({ scrollY: 0, scrollFraction: 0 });

  // Sync theme attribute on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sp_portfolio_theme', theme);
  }, [theme]);

  // Circular Spreading Theme Transition (View Transitions API + Fallback)
  const handleToggleTheme = useCallback(
    async (event) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      if (
        document.startViewTransition &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const transition = document.startViewTransition(() => {
          document.documentElement.setAttribute('data-theme', nextTheme);
          setTheme(nextTheme);
        });

        try {
          await transition.ready;
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 720,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        } catch {
          // Ignore interrupted transition
        }
      } else {
        const wave = document.createElement('div');
        wave.className = 'theme-spread-fallback';
        wave.style.background = nextTheme === 'light' ? '#f8fafc' : '#060813';
        wave.style.clipPath = `circle(0px at ${x}px ${y}px)`;
        document.body.appendChild(wave);

        requestAnimationFrame(() => {
          wave.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`;
        });

        setTimeout(() => {
          setTheme(nextTheme);
          wave.style.opacity = '0';
          wave.style.transition = 'opacity 0.3s ease';
          setTimeout(() => wave.remove(), 320);
        }, 480);
      }
    },
    [theme]
  );

  // Scroll tracking & active section ScrollSpy
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollFraction = Math.min(1, Math.max(0, scrollY / docHeight));
      setScrollState({ scrollY, scrollFraction });

      const sections = document.querySelectorAll('main section[id]');
      let current = 'home';
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - 180) {
          current = sec.getAttribute('id') || 'home';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal IntersectionObserver for all .reveal blocks
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollSystem
        activeSection={activeSection}
        scrollFraction={scrollState.scrollFraction}
        scrollY={scrollState.scrollY}
      />
      <ParticleCanvas />

      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        activeSection={activeSection}
        isScrolled={scrollState.scrollY > 24}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <Footer />
    </>
  );
}
