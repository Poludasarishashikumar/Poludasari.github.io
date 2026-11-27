/**
 * SHASHIKUMAR POLUDASARI — PORTFOLIO INTERACTIVE ENGINE
 * Handles Typewriter, Particle Network, ScrollSpy, Reveal Animations,
 * Skill Filtering, Theme Switching, Resume Modal, and Clipboard Actions.
 */

document.addEventListener('DOMContentLoaded', () => {
    /* ======================================================================
       1. THEME TOGGLE (DARK / LIGHT)
       ====================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const savedTheme = localStorage.getItem('sp_portfolio_theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', nextTheme);
            localStorage.setItem('sp_portfolio_theme', nextTheme);
        });
    }

    /* ======================================================================
       2. MOBILE NAVIGATION MENU
       ====================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('mobile-open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('mobile-open');
            });
        });
    }

    /* ======================================================================
       3. STICKY NAVBAR, SCROLL PROGRESS & SCROLLSPY
       ====================================================================== */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('main section[id]');

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Navbar glass effect
        if (navbar) {
            if (scrollY > 30) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Top progress bar
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolledPct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
            scrollProgress.style.width = `${scrolledPct}%`;
        }

        // ScrollSpy active nav link
        let currentSectionId = '';
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop - 140;
            const sectionHeight = sec.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ======================================================================
       4. TYPEWRITER HERO EFFECT
       ====================================================================== */
    const typewriterEl = document.getElementById('typewriter');
    const roles = [
        'Ruby on Rails Applications',
        'Multi-Tenant B2B SaaS Platforms',
        'React & JavaScript Frontends',
        'Scalable REST APIs & Schemas',
        'Stripe & QuickBooks Integrations'
    ];

    if (typewriterEl) {
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeLoop = () => {
            const currentPhrase = roles[roleIndex];
            if (isDeleting) {
                typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 35 : 75;

            if (!isDeleting && charIndex === currentPhrase.length) {
                speed = 2000; // Pause at full word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 400;
            }

            setTimeout(typeLoop, speed);
        };

        typeLoop();
    }

    /* ======================================================================
       5. INTERSECTION OBSERVER: REVEAL & SKILL BARS
       ====================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const skillFills = document.querySelectorAll('.skill-fill');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate any skill progress bars inside this element
                const bars = entry.target.querySelectorAll('.skill-fill');
                bars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    if (targetWidth) {
                        bar.style.width = targetWidth;
                    }
                });
            }
        });
    }, { threshold: 0.14 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Also ensure any already visible skill bars animate
    setTimeout(() => {
        skillFills.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                bar.style.width = bar.getAttribute('data-width');
            }
        });
    }, 400);

    /* ======================================================================
       6. SKILLS CATEGORY FILTER
       ====================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 20);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ======================================================================
       7. RESUME MODAL & PRINT HANDLER
       ====================================================================== */
    const resumeModal = document.getElementById('resume-modal');
    const openResumeBtn = document.getElementById('open-resume-btn');
    const heroResumeBtn = document.getElementById('hero-resume-btn');
    const closeResumeBtn = document.getElementById('close-resume-btn');
    const printResumeBtn = document.getElementById('print-resume-btn');

    const openModal = () => {
        if (resumeModal) {
            resumeModal.classList.add('open');
            resumeModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeModal = () => {
        if (resumeModal) {
            resumeModal.classList.remove('open');
            resumeModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    };

    if (openResumeBtn) openResumeBtn.addEventListener('click', openModal);
    if (heroResumeBtn) heroResumeBtn.addEventListener('click', openModal);
    if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeModal);

    if (resumeModal) {
        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && resumeModal && resumeModal.classList.contains('open')) {
            closeModal();
        }
    });

    if (printResumeBtn) {
        printResumeBtn.addEventListener('click', () => {
            window.print();
        });
    }

    /* ======================================================================
       8. COPY TO CLIPBOARD BUTTONS
       ====================================================================== */
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;
            try {
                await navigator.clipboard.writeText(textToCopy);
                const originalText = btn.textContent;
                btn.textContent = 'Copied ✓';
                btn.style.color = 'var(--accent-emerald)';
                btn.style.borderColor = 'var(--accent-emerald)';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 2000);
            } catch (err) {
                btn.textContent = 'Press Ctrl+C';
            }
        });
    });

    /* ======================================================================
       9. CONTACT FORM MAILTO HANDLER
       ====================================================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('sender-name').value.trim();
            const email = document.getElementById('sender-email').value.trim();
            const subject = document.getElementById('sender-subject').value.trim();
            const message = document.getElementById('sender-message').value.trim();

            const mailtoBody = encodeURIComponent(
                `Hello Shashikumar,\n\n${message}\n\nBest regards,\n${name}\n${email}`
            );
            const mailtoSubject = encodeURIComponent(subject);
            window.location.href = `mailto:shashikumarpoludasari@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        });
    }

    /* ======================================================================
       10. INTERACTIVE PARTICLE CANVAS
       ====================================================================== */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particleCount = Math.min(45, Math.floor(width / 32));
        const particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 1.8 + 0.8
        }));

        const drawParticles = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(99, 102, 241, 0.45)';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(6, 182, 212, ${0.14 * (1 - dist / 130)})`;
                        ctx.lineWidth = 0.7;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(drawParticles);
        };

        drawParticles();
    }
});
