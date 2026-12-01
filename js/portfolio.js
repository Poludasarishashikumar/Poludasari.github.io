/**
 * SHASHIKUMAR POLUDASARI — PORTFOLIO INTERACTIVE ENGINE (v2)
 * Features:
 * 1. Circular Spreading Theme Transition (View Transitions API + Radial Fallback)
 * 2. Dual-Layer Glowing Mouse Cursor + Spotlight + Sparkle Trail
 * 3. Proper Zero-Jitter Name Typing Animation -> Seamless Role Typewriter
 * 4. Unique Scroll Experience (Laser Top Bar, Right Section Rail, Self-Drawing Timeline, Circular Top Ring, Parallax Orbs)
 * 5. Card Radial Spotlight & Subtle 3D Tilt + Animated Metric Counters
 */

document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ======================================================================
       1. CIRCULAR SPREADING THEME TRANSITION (DARK <-> LIGHT)
       ====================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');

    const syncThemeIcons = (theme) => {
        if (!sunIcon || !moonIcon) return;
        if (theme === 'dark') {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    };

    const savedTheme = localStorage.getItem('sp_portfolio_theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);
    syncThemeIcons(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', async (event) => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

            // Exact origin of the click / toggle button
            const rect = themeToggleBtn.getBoundingClientRect();
            const x = event.clientX || (rect.left + rect.width / 2);
            const y = event.clientY || (rect.top + rect.height / 2);

            // Furthest corner distance so the circle covers 100% of any screen
            const endRadius = Math.hypot(
                Math.max(x, window.innerWidth - x),
                Math.max(y, window.innerHeight - y)
            );

            // Native View Transitions API for true pixel-perfect circular theme spread
            if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                const transition = document.startViewTransition(() => {
                    htmlEl.setAttribute('data-theme', nextTheme);
                    localStorage.setItem('sp_portfolio_theme', nextTheme);
                    syncThemeIcons(nextTheme);
                });

                try {
                    await transition.ready;
                    document.documentElement.animate(
                        {
                            clipPath: [
                                `circle(0px at ${x}px ${y}px)`,
                                `circle(${endRadius}px at ${x}px ${y}px)`
                            ]
                        },
                        {
                            duration: 720,
                            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                            pseudoElement: '::view-transition-new(root)'
                        }
                    );
                } catch (_) {
                    // Safely ignore interrupted transitions
                }
            } else {
                // Fallback radial wave overlay for older browsers
                const wave = document.createElement('div');
                wave.className = 'theme-spread-fallback';
                wave.style.background = nextTheme === 'light' ? '#f8fafc' : '#060813';
                wave.style.clipPath = `circle(0px at ${x}px ${y}px)`;
                document.body.appendChild(wave);

                requestAnimationFrame(() => {
                    wave.style.clipPath = `circle(${endRadius}px at ${x}px ${y}px)`;
                });

                setTimeout(() => {
                    htmlEl.setAttribute('data-theme', nextTheme);
                    localStorage.setItem('sp_portfolio_theme', nextTheme);
                    syncThemeIcons(nextTheme);
                    wave.style.opacity = '0';
                    wave.style.transition = 'opacity 0.3s ease';
                    setTimeout(() => wave.remove(), 320);
                }, 480);
            }
        });
    }

    /* ======================================================================
       2. CUSTOM GLOWING CURSOR, AMBIENT SPOTLIGHT & CARD RADIAL TRACKING
       ====================================================================== */
    const cursorGlow = document.getElementById('cursor-glow');
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');

    if (isFinePointer && cursorDot && cursorRing && cursorGlow) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;
        let glowX = mouseX;
        let glowY = mouseY;
        let lastSparkTime = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '1';
            cursorGlow.style.opacity = '1';

            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

            // Subtle glowing sparkle particles when moving fast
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
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorRing.style.opacity = '0';
            cursorGlow.style.opacity = '0';
        });

        // Smooth spring interpolation loop (sleeps automatically when cursor settles)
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

        window.addEventListener('mousemove', () => {
            if (!cursorRafId && !document.hidden) {
                cursorRafId = requestAnimationFrame(animateCursor);
            }
        }, { passive: true });

        // Morph cursor on interactive elements
        const interactiveSelectors = 'a, button, input, textarea, .project-card, .skill-category-card, .domain-chip';
        document.querySelectorAll(interactiveSelectors).forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorRing.classList.add('cursor-hover');
                cursorDot.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorRing.classList.remove('cursor-hover');
                cursorDot.classList.remove('cursor-hover');
            });
        });

        window.addEventListener('mousedown', () => cursorRing.classList.add('cursor-click'));
        window.addEventListener('mouseup', () => cursorRing.classList.remove('cursor-click'));

        // Card Spotlight & Subtle 3D Tilt
        document.querySelectorAll('.spotlight-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);

                if (card.classList.contains('tilt-card')) {
                    const rotateY = ((x / rect.width) - 0.5) * 6;
                    const rotateX = ((0.5 - (y / rect.height))) * 6;
                    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
                }
            });

            card.addEventListener('mouseleave', () => {
                if (card.classList.contains('tilt-card')) {
                    card.style.transform = '';
                }
            });
        });
    }

    /* ======================================================================
       3. PROPER ZERO-JITTER NAME TYPING -> SEAMLESS ROLE TYPEWRITER
       ====================================================================== */
    const firstNameEl = document.getElementById('typed-firstname');
    const nameBreakEl = document.getElementById('typed-name-break');
    const lastNameEl = document.getElementById('typed-lastname');
    const nameCaret = document.getElementById('name-caret');

    const typewriterEl = document.getElementById('typewriter');
    const roleCaret = document.getElementById('role-caret');

    const firstNameText = 'Shashikumar';
    const lastNameText = 'Poludasari';

    const roles = [
        'Ruby on Rails Apps',
        'Multi-Tenant B2B SaaS',
        'React & JS Frontends',
        'Scalable REST APIs',
        'Stripe & QuickBooks Sync'
    ];

    const startRoleTypewriter = () => {
        if (!typewriterEl) return;
        if (roleCaret) roleCaret.classList.remove('hidden-caret');

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        const typeRoleLoop = () => {
            const currentPhrase = roles[roleIndex];

            if (isDeleting) {
                charIndex--;
                typewriterEl.textContent = currentPhrase.substring(0, charIndex);
            } else {
                charIndex++;
                typewriterEl.textContent = currentPhrase.substring(0, charIndex);
            }

            let delay = isDeleting ? 36 : 68;

            if (!isDeleting && charIndex === currentPhrase.length) {
                delay = 2100;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 320;
            }

            setTimeout(typeRoleLoop, delay);
        };

        setTimeout(typeRoleLoop, 1400);
    };

    if (firstNameEl && lastNameEl) {
        let fIdx = 0;
        let lIdx = 0;

        const typeFullName = () => {
            if (fIdx < firstNameText.length) {
                fIdx++;
                firstNameEl.textContent = firstNameText.substring(0, fIdx);
                setTimeout(typeFullName, 65);
            } else if (lIdx < lastNameText.length) {
                if (nameBreakEl && nameBreakEl.style.display === 'none') {
                    nameBreakEl.style.display = 'inline';
                }
                lIdx++;
                lastNameEl.textContent = lastNameText.substring(0, lIdx);
                setTimeout(typeFullName, 72);
            } else {
                // Name finished typing cleanly! Hand off caret to the role typewriter
                setTimeout(() => {
                    if (nameCaret) nameCaret.classList.add('hidden-caret');
                    startRoleTypewriter();
                }, 450);
            }
        };

        setTimeout(typeFullName, 220);
    } else {
        startRoleTypewriter();
    }

    /* ======================================================================
       4. MOBILE NAVIGATION DRAWER
       ====================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuIconBars = document.getElementById('menu-icon-bars');
    const menuIconClose = document.getElementById('menu-icon-close');

    const toggleMobileMenu = (forceClose = false) => {
        if (!navLinksContainer || !mobileMenuBtn) return;
        const isOpen = forceClose ? false : !navLinksContainer.classList.contains('mobile-open');
        navLinksContainer.classList.toggle('mobile-open', isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
        if (menuIconBars && menuIconClose) {
            menuIconBars.style.display = isOpen ? 'none' : 'block';
            menuIconClose.style.display = isOpen ? 'block' : 'none';
        }
    };

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
        navLinks.forEach(link => link.addEventListener('click', () => toggleMobileMenu(true)));

        document.addEventListener('click', (e) => {
            if (
                navLinksContainer.classList.contains('mobile-open') &&
                !navLinksContainer.contains(e.target) &&
                !mobileMenuBtn.contains(e.target)
            ) {
                toggleMobileMenu(true);
            }
        });
    }

    /* ======================================================================
       5. UNIQUE SCROLL ENGINE (LASER BAR, RAIL, RING, TIMELINE, PARALLAX)
       ====================================================================== */
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const railDots = document.querySelectorAll('.rail-dot');
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    const scrollRingCircle = document.getElementById('scroll-ring-circle');
    const timelineEl = document.getElementById('experience-timeline');
    const timelineFill = document.getElementById('timeline-track-fill');
    const orb1 = document.getElementById('orb-1');
    const orb2 = document.getElementById('orb-2');
    const orb3 = document.getElementById('orb-3');
    const sections = document.querySelectorAll('main section[id]');

    const ringCircumference = 138; // 2 * PI * 22

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollFraction = Math.min(1, Math.max(0, scrollY / docHeight));

        // 1. Sticky Glass Navbar
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 24);
        }

        // 2. Top Laser Progress Bar
        if (scrollProgress) {
            scrollProgress.style.width = `${scrollFraction * 100}%`;
        }

        // 3. Floating Circular Progress Back-to-Top Button
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', scrollY > 320);
        }
        if (scrollRingCircle) {
            const offset = ringCircumference - (scrollFraction * ringCircumference);
            scrollRingCircle.style.strokeDashoffset = `${offset}`;
        }

        // 4. Self-Drawing Experience Timeline Laser Beam
        if (timelineEl && timelineFill) {
            const rect = timelineEl.getBoundingClientRect();
            const triggerPoint = window.innerHeight * 0.68;
            const progressed = triggerPoint - rect.top;
            const pct = Math.min(100, Math.max(0, (progressed / rect.height) * 100));
            timelineFill.style.height = `${pct}%`;
        }

        // 5. Subtle Parallax Ambient Orbs
        if (orb1 && orb2 && orb3) {
            orb1.style.transform = `translate3d(0, ${scrollY * 0.08}px, 0)`;
            orb2.style.transform = `translate3d(0, ${-scrollY * 0.06}px, 0)`;
            orb3.style.transform = `translate3d(0, ${-scrollY * 0.04}px, 0)`;
        }

        // 6. Active Section ScrollSpy (Navbar + Right Rail)
        let currentSectionId = 'home';
        sections.forEach(sec => {
            const top = sec.offsetTop - 180;
            if (scrollY >= top) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
        });
        railDots.forEach(dot => {
            dot.classList.toggle('active', dot.getAttribute('href') === `#${currentSectionId}`);
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ======================================================================
       6. REVEAL ANIMATIONS, SKILL BARS & ANIMATED METRIC COUNTERS
       ====================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const animateCounter = (el) => {
        if (el.dataset.counted === 'true') return;
        el.dataset.counted = 'true';

        const target = parseInt(el.getAttribute('data-count') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1300;
        const startTime = performance.now();

        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            // Ease-out expo
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            el.textContent = `${current}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = `${target}${suffix}`;
            }
        };
        requestAnimationFrame(step);
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skill bars inside revealed block
                entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    if (targetWidth) bar.style.width = targetWidth;
                });

                // Animate metric counters inside revealed block
                entry.target.querySelectorAll('.metric-value[data-count]').forEach(animateCounter);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ======================================================================
       7. SKILLS CATEGORY FILTER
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
                    requestAnimationFrame(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ======================================================================
       8. RESUME MODAL & PRINT HANDLER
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
        printResumeBtn.addEventListener('click', () => window.print());
    }

    /* ======================================================================
       9. COPY TO CLIPBOARD & CONTACT MAILTO
       ====================================================================== */
    document.querySelectorAll('.copy-btn').forEach(btn => {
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
            } catch (_) {
                btn.textContent = 'Ctrl+C';
            }
        });
    });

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
       10. INTERACTIVE MOUSE-REACTIVE PARTICLE CONSTELLATION CANVAS
       ====================================================================== */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        let pointer = { x: -9999, y: -9999 };

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }, { passive: true });

        if (isFinePointer) {
            window.addEventListener('mousemove', (e) => {
                pointer.x = e.clientX;
                pointer.y = e.clientY;
            }, { passive: true });
        }

        const particleCount = Math.min(50, Math.max(18, Math.floor(width / 30)));
        const particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            radius: Math.random() * 1.8 + 0.8
        }));

        const drawParticles = () => {
            if (document.hidden) {
                requestAnimationFrame(drawParticles);
                return;
            }
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(99, 102, 241, 0.5)';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                // Connect to pointer if nearby (squared check avoids unnecessary sqrt)
                const pdx = p.x - pointer.x;
                const pdy = p.y - pointer.y;
                const pDistSq = pdx * pdx + pdy * pdy;
                if (pDistSq < 25600) {
                    const pDist = Math.sqrt(pDistSq);
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(6, 182, 212, ${0.32 * (1 - pDist / 160)})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(pointer.x, pointer.y);
                    ctx.stroke();
                }

                // Connect nearby particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 15625) {
                        const dist = Math.sqrt(distSq);
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.14 * (1 - dist / 125)})`;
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
