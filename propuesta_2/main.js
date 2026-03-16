document.addEventListener('DOMContentLoaded', () => {

    /* ===============================================
       1. LENIS SMOOTH SCROLL (Premium feel)
       =============================================== */
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    // Integration Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);

    /* ===============================================
       2. INITIAL LOADER ANIMATION
       =============================================== */
    // Wait for fonts & page to load slightly to prevent flash
    window.addEventListener('load', () => {
        const tlLoader = gsap.timeline({
            onComplete: () => {
                document.body.classList.remove('loading');
                initScrollAnimations();
            }
        });

        // Text reveal in loader
        tlLoader.to('.loader-text span', {
            y: '0%',
            duration: 0.8,
            stagger: 0.05,
            ease: "power4.out"
        })
        // Progress bar fill
        .to('.loader-progress::after', {
            width: '100%',
            duration: 1,
            ease: "power2.inOut"
        }, "-=0.5")
        // Hide loader
        .to('.loader', {
            yPercent: -100,
            duration: 0.8,
            ease: "expo.inOut",
            delay: 0.2
        })
        // Reveal Navbar & Hero supertitle
        .to('.navbar, .supertitle-wrap', {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.3")
        // Reveal Hero Text lines
        .fromTo('.hero-title .line', 
            { y: 100, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.15, ease: "power4.out" }
        , "-=0.2")
        // Subtitle & CTA
        .to('.hero-subtitle, .hero-cta-wrapper, .scroll-indicator', {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.5");
    });

    /* ===============================================
       3. MAGNETIC BUTTONS (Awwwards Style)
       =============================================== */
    const magneticElements = document.querySelectorAll('[data-magnetic]');

    magneticElements.forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            const position = el.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;

            // Move the button itself
            gsap.to(el, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.6,
                ease: "power3.out"
            });
            
            // Move the text inside a bit closer
            const text = el.querySelector('.btn-text');
            if(text) {
                gsap.to(text, {
                    x: x * 0.1,
                    y: y * 0.1,
                    duration: 0.6,
                    ease: "power3.out"
                });
            }
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                x: 0,
                y: 0,
                duration: 1,
                ease: "elastic.out(1, 0.3)"
            });
            const text = el.querySelector('.btn-text');
            if(text) {
                gsap.to(text, {
                    x: 0,
                    y: 0,
                    duration: 1,
                    ease: "elastic.out(1, 0.3)"
                });
            }
        });
    });

    /* ===============================================
       4. SCROLLTRIGGER ANIMATIONS
       =============================================== */
    function initScrollAnimations() {
        
        // 4.1 Sub-Background Parallax (Glows)
        gsap.to('.glow-1', {
            yPercent: 50,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        gsap.to('.glow-2', {
            yPercent: -50,
            ease: "none",
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        // 4.2 Generic Fade Ups
        const fadeElements = gsap.utils.toArray('.gsap-fade');
        fadeElements.forEach((el) => {
            gsap.fromTo(el, 
                { autoAlpha: 0, y: 30 },
                { 
                    autoAlpha: 1, 
                    y: 0, 
                    duration: 1, 
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%", // Trigger when top of element hits 85% of viewport
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // 4.3 Title Reveals (Char by Char / Line by Line)
        const revealTitles = gsap.utils.toArray('.gsap-reveal');
        revealTitles.forEach((title) => {
            // Very simple line split simulation via CSS setup, but we animate the whole block here smoothly
            gsap.fromTo(title,
                { autoAlpha: 0, y: 50, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
                {
                    autoAlpha: 1,
                    y: 0,
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                    duration: 1.2,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: title,
                        start: "top 85%",
                    }
                }
            );
        });

        // 4.4 Service Cards Staggering (Split Scroll Section)
        const serviceCards = gsap.utils.toArray('.gsap-slide-up');
        // If we want them to enter as we scroll past them:
        serviceCards.forEach((card, i) => {
            gsap.fromTo(card, 
                { autoAlpha: 0, x: 50 },
                {
                    autoAlpha: 1,
                    x: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                    }
                }
            );
        });

        // 4.5 Timeline drawing and points revealing
        const timelineSteps = gsap.utils.toArray('.gsap-timeline-item');
        timelineSteps.forEach((step, i) => {
            gsap.fromTo(step,
                { autoAlpha: 0, x: -30 },
                {
                    autoAlpha: 1,
                    x: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: step,
                        start: "top 80%",
                    }
                }
            );
            
            // Marker scale pop
            const marker = step.querySelector('.l-marker');
            if(marker) {
                gsap.fromTo(marker,
                    { scale: 0 },
                    {
                        scale: 1,
                        duration: 0.6,
                        ease: "back.out(2)",
                        scrollTrigger: {
                            trigger: step,
                            start: "top 80%",
                        }
                    }
                );
            }
        });
        
    }

    /* ===============================================
       5. SMOOTH ANCHOR LINKS -> Lenis ScrollTo
       =============================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                lenis.scrollTo(target, {
                    offset: 0,
                    duration: 1.5,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
                });
            }
        });
    });

    /* ===============================================
       6. MODAL — Multi-step Diagnostic Form
       =============================================== */
    const modal = document.getElementById('formModal');
    const STEPS = ['mstep-0', 'mstep-1', 'mstep-2', 'mstep-3', 'mstep-success'];
    const dots  = document.querySelectorAll('.p2-dot');
    let currentStep = 0;

    const showStep = (index) => {
        STEPS.forEach((id, i) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        currentStep = index;
        const panel = modal.querySelector('.p2-modal-panel');
        if (panel) panel.scrollTop = 0;
    };

    const openModal = () => {
        showStep(0);
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeModal = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    };

    // All .js-open-modal triggers
    document.querySelectorAll('.js-open-modal').forEach((el) => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    // Close triggers
    document.querySelectorAll('.js-close-modal').forEach((el) => {
        el.addEventListener('click', closeModal);
    });

    // Background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    // Next buttons
    modal.querySelectorAll('.p2-next').forEach((btn) => {
        btn.addEventListener('click', () => {
            const next    = parseInt(btn.dataset.next, 10);
            const require = btn.dataset.require;
            if (require) {
                const selected = modal.querySelector(`input[name="${require}"]:checked`);
                if (!selected) {
                    btn.style.transform = 'translateX(-6px)';
                    setTimeout(() => { btn.style.transform = ''; }, 200);
                    return;
                }
            }
            showStep(next);
        });
    });

    // Back buttons
    modal.querySelectorAll('.p2-back').forEach((btn) => {
        btn.addEventListener('click', () => {
            showStep(parseInt(btn.dataset.back, 10));
        });
    });

    // Form submit → success
    const contactForm = document.getElementById('modalContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showStep(4);
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    }

});

