document.addEventListener('DOMContentLoaded', () => {

    /* ===================================================
       1. AOS - Animate on Scroll
       =================================================== */
    AOS.init({
        duration: 800,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        once: true,
        offset: 60,
    });

    /* ===================================================
       2. NAV - Add scrolled class
       =================================================== */
    const nav = document.getElementById('nav');
    const onScroll = () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ===================================================
       3. SWIPER - Testimonial Slider
       =================================================== */
    new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 32,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            prevEl: '.swiper-button-prev',
            nextEl: '.swiper-button-next',
        },
        breakpoints: {
            768: { slidesPerView: 1.2 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 2.5 },
        },
    });

    /* ===================================================
       4. COUNTUP - Hero Stats
       =================================================== */
    let countUpTriggered = false;

    const triggerCountUp = () => {
        if (countUpTriggered) return;

        const statEls = document.querySelectorAll('.h-stat-num[data-count]');
        statEls.forEach((el) => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            const isMillion = target >= 1000000;

            const options = {
                startVal: 0,
                duration: 2,
                separator: ',',
                prefix: isMillion ? '$' : '',
                suffix: isMillion ? 'M+' : '',
                formattingFn: isMillion
                    ? (n) => `$${(n / 1000000).toFixed(1)}M+`
                    : undefined,
            };

            const cu = new countUp.CountUp(el, isMillion ? 1 : target, options);
            if (!cu.error) cu.start();
        });

        countUpTriggered = true;
    };

    // Trigger when hero stats come into view
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) triggerCountUp();
            },
            { threshold: 0.3 }
        );
        statsObserver.observe(heroStats);
    }

    /* ===================================================
       5. FAQ - Accordion
       =================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
        const trigger = item.querySelector('.faq-trigger');
        const answer = item.querySelector('.faq-answer');

        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

            // Close all
            faqItems.forEach((other) => {
                other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
                other.querySelector('.faq-answer').classList.remove('open');
            });

            // Toggle this one
            if (!isExpanded) {
                trigger.setAttribute('aria-expanded', 'true');
                answer.classList.add('open');
            }
        });
    });

    /* ===================================================
       6. GSAP - Hero entrance
       =================================================== */
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero parallax on image
        const heroImg = document.querySelector('.hero-img');
        if (heroImg) {
            gsap.to(heroImg, {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }

        // Results banner parallax
        const rbImg = document.querySelector('.rb-img');
        if (rbImg) {
            gsap.to(rbImg, {
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.results-banner',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }
    }

    /* ===================================================
       7. CTA Buttons - Smooth hover scale
       =================================================== */
    document.querySelectorAll('.btn-primary').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, { scale: 1.04, duration: 0.25, ease: 'power2.out' });
            }
        });
        btn.addEventListener('mouseleave', () => {
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power2.out' });
            }
        });
    });

    /* ===================================================
       8. MODAL — Multi-step Diagnostic Form
       =================================================== */
    const modal   = document.getElementById('formModal');
    const STEPS   = ['mstep-0', 'mstep-1', 'mstep-2', 'mstep-3', 'mstep-success'];
    const dots    = document.querySelectorAll('.step-dot');
    let currentStep = 0;

    const showStep = (index) => {
        STEPS.forEach((id, i) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.classList.toggle('active', i === index);
        });
        // Update dots (only steps 0–3, not success)
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        currentStep = index;
        // Scroll panel to top
        const panel = modal.querySelector('.modal-panel');
        if (panel) panel.scrollTop = 0;
    };

    const openModal = () => {
        showStep(0);
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        // Re-init lucide icons inside modal
        if (typeof lucide !== 'undefined') lucide.createIcons();
    };

    const closeModal = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    };

    // All open-modal triggers: .js-open-modal AND all btn-primary anchors
    document.querySelectorAll('.js-open-modal').forEach((el) => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    // Intercept all .btn-primary <a> tags (they link to agendar.html)
    document.querySelectorAll('a.btn-primary').forEach((el) => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    // Close triggers
    document.querySelectorAll('.js-close-modal').forEach((el) => {
        el.addEventListener('click', closeModal);
    });

    // Click overlay background to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    // Next step buttons
    modal.querySelectorAll('.modal-next').forEach((btn) => {
        btn.addEventListener('click', () => {
            const next    = parseInt(btn.dataset.next, 10);
            const require = btn.dataset.require;

            // Validate radio selection if required
            if (require) {
                const selected = modal.querySelector(`input[name="${require}"]:checked`);
                if (!selected) {
                    btn.classList.add('shake');
                    setTimeout(() => btn.classList.remove('shake'), 500);
                    return;
                }
            }
            showStep(next);
        });
    });

    // Back buttons
    modal.querySelectorAll('.modal-back').forEach((btn) => {
        btn.addEventListener('click', () => {
            const back = parseInt(btn.dataset.back, 10);
            showStep(back);
        });
    });

    // Contact form submit → success screen
    const contactForm = document.getElementById('modalContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showStep(4); // success
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    }

});

