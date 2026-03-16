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

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);

    /* ===============================================
       2. INITIAL LOADER ANIMATION
       =============================================== */
    window.addEventListener('load', () => {
        const tlLoader = gsap.timeline({
            onComplete: () => {
                document.body.classList.remove('loading');
                initScrollAnimations();
            }
        });

        tlLoader.to('.loader-text span', {
            y: '0%',
            duration: 0.8,
            stagger: 0.05,
            ease: "power4.out"
        })
        .to('.loader-progress::after', {
            width: '100%',
            duration: 1,
            ease: "power2.inOut"
        }, "-=0.5")
        .to('.loader', {
            yPercent: -100,
            duration: 0.8,
            ease: "expo.inOut",
            delay: 0.2
        })
        .to('.supertitle-wrap', {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out"
        }, "-=0.3")
        .fromTo('.hero-title .line', 
            { y: 100, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.15, ease: "power4.out" }
        , "-=0.2")
        .to('.hero-subtitle, .hero-cta-wrapper', {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out"
        }, "-=0.5");
    });

    /* ===============================================
       3. MAGNETIC BUTTONS (Converted to smooth hover)
       =============================================== */
    const magneticElements = document.querySelectorAll('[data-magnetic]');

    magneticElements.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            gsap.to(el, { scale: 1.05, duration: 0.3, ease: "power2.out" });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(el, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
    });

    /* ===============================================
       4. SCROLLTRIGGER ANIMATIONS & ZEBRA LOGIC
       =============================================== */
    function initScrollAnimations() {
        
        // 4.1 Sub-Background Parallax 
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

        // Dynamic Glow hiding on White Sections to avoid dirtying the white background
        const lightSections = document.querySelectorAll('.bg-white');
        lightSections.forEach(section => {
            ScrollTrigger.create({
                trigger: section,
                start: "top center", // When white section hits center
                end: "bottom center", // When white section leaves center
                onEnter: () => gsap.to('.glow-wrap', { autoAlpha: 0, duration: 0.3 }),
                onLeave: () => gsap.to('.glow-wrap', { autoAlpha: 1, duration: 0.3 }),
                onEnterBack: () => gsap.to('.glow-wrap', { autoAlpha: 0, duration: 0.3 }),
                onLeaveBack: () => gsap.to('.glow-wrap', { autoAlpha: 1, duration: 0.3 }),
            });
        });

        // 4.2 Generic Fade Ups (Using simpler syntax)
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
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // Additional Fade up with heavier Y axis for cards
        const fadeUpElements = gsap.utils.toArray('.gsap-fade-up, .gsap-slide-up, .gsap-scale-up');
        fadeUpElements.forEach((el) => {
            let startScale = el.classList.contains('gsap-scale-up') ? 0.95 : 1;
            
            gsap.fromTo(el, 
                { autoAlpha: 0, y: 50, scale: startScale },
                { 
                    autoAlpha: 1, 
                    y: 0, 
                    scale: 1,
                    duration: 1, 
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // 4.3 Title Reveals
        const revealTitles = gsap.utils.toArray('.gsap-reveal');
        revealTitles.forEach((title) => {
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

        // 4.4 Timeline points (Llamada Estrategica)
        const timelineSteps = gsap.utils.toArray('.gsap-timeline-item');
        timelineSteps.forEach((step) => {
            gsap.fromTo(step,
                { autoAlpha: 0, x: -30 },
                {
                    autoAlpha: 1,
                    x: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: { trigger: step, start: "top 80%" }
                }
            );
        });
    }

    /* ===============================================
       5. FAQ ACCORDION LOGIC
       =============================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const isActive = header.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                header.classList.add('active');
                const content = header.nextElementSibling;
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    /* ===============================================
       6. SMOOTH ANCHOR LINKS -> Lenis ScrollTo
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

});
