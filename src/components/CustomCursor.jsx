import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const glowRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    const cursorGlow = glowRef.current;
    const cursorDot = dotRef.current;
    const cursorRing = ringRef.current;
    if (!cursorGlow || !cursorDot || !cursorRing) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let lastSparkTime = 0;
    let cursorRafId = null;

    const animateCursor = () => {
      const dxRing = mouseX - ringX;
      const dyRing = mouseY - ringY;
      const dxGlow = mouseX - glowX;
      const dyGlow = mouseY - glowY;

      ringX += dxRing * 0.18;
      ringY += dyRing * 0.18;
      glowX += dxGlow * 0.09;
      glowY += dyGlow * 0.09;

      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dxGlow) > 0.2 || Math.abs(dyGlow) > 0.2) {
        cursorRafId = requestAnimationFrame(animateCursor);
      } else {
        cursorRafId = null;
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      cursorGlow.style.opacity = '1';
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      if (!cursorRafId && !document.hidden) {
        cursorRafId = requestAnimationFrame(animateCursor);
      }

      // Subtle sparkle trail on fast movement
      const now = performance.now();
      if (now - lastSparkTime > 75 && Math.hypot(e.movementX, e.movementY) > 14) {
        lastSparkTime = now;
        const spark = document.createElement('span');
        spark.className = 'cursor-trail-spark';
        spark.style.left = `${mouseX}px`;
        spark.style.top = `${mouseY}px`;
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 650);
      }

      // Event-delegated card spotlight + 3D tilt (works for all dynamically filtered cards)
      const card = e.target.closest?.('.spotlight-card');
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        if (card.classList.contains('tilt-card')) {
          const rotateY = (x / rect.width - 0.5) * 6;
          const rotateX = (0.5 - y / rect.height) * 6;
          card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        }
      }
    };

    const handleMouseOver = (e) => {
      if (e.target.closest?.('a, button, input, textarea, .project-card, .skill-category-card, .domain-chip')) {
        cursorRing.classList.add('cursor-hover');
        cursorDot.classList.add('cursor-hover');
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest?.('a, button, input, textarea, .project-card, .skill-category-card, .domain-chip')) {
        cursorRing.classList.remove('cursor-hover');
        cursorDot.classList.remove('cursor-hover');
      }
      const leftCard = e.target.closest?.('.tilt-card');
      if (leftCard && !leftCard.contains(e.relatedTarget)) {
        leftCard.style.transform = '';
      }
    };

    const handleMouseLeave = () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
      cursorGlow.style.opacity = '0';
    };

    const handleMouseDown = () => cursorRing.classList.add('cursor-click');
    const handleMouseUp = () => cursorRing.classList.remove('cursor-click');

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      if (cursorRafId) cancelAnimationFrame(cursorRafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      <div className="cursor-Ambient-glow" ref={glowRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}
