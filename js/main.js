// Initialize Icons
lucide.createIcons();

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// Custom Helper to split text into characters/lines for animation without paid plugins
function splitTextIntoSpans(selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
        const text = el.innerText;
        el.innerHTML = text.split('').map(char => {
            return char === ' ' ? '&nbsp;' : `<span class="char opacity-0 translate-y-4 inline-block">${char}</span>`;
        }).join('');
    });
}

// ------------------------------------------------------------------
// Loader Logic
// ------------------------------------------------------------------
const loaderElement = document.getElementById('loader');
if (loaderElement) {
    const loaderTl = gsap.timeline();

    loaderTl.to('.loader-line', {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut'
    })
        .to('.loader-text', {
            y: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, "-=1")
        .to('.loader-text', {
            y: '-100%',
            duration: 0.8,
            ease: 'power3.in',
            delay: 0.5
        })
        .to('#loader', {
            yPercent: -100,
            duration: 1,
            ease: 'power4.inOut'
        })
        // Trigger Hero Animations after Loader
        .add(() => {
            playHeroAnimations();
        }, "-=0.5");
} else {
    // If no loader (subpages might skip it or have a faster one), just play hero anims
    playHeroAnimations();
}


// ------------------------------------------------------------------
// Hero Animations
// ------------------------------------------------------------------
function playHeroAnimations() {
    // Only run if elements exist
    if (!document.querySelector('.hero-title-line')) return;

    const tl = gsap.timeline();

    tl.to('.hero-title-line', {
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    })
        .to('.hero-text-reveal', {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out'
        }, "-=0.8")
        .to('.nav-anim', {
            opacity: 1,
            duration: 1,
            ease: 'power2.out'
        }, "-=1");
}

// Hero Parallax
if (document.querySelector('.hero-bg-wrapper')) {
    gsap.to('.hero-bg-wrapper', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: 'header',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
}

// Hero Background Video - freeze on last frame
const heroVideo = document.querySelector('.hero-bg-video');
if (heroVideo) {
    heroVideo.addEventListener('ended', () => {
        heroVideo.pause();
        if (!isNaN(heroVideo.duration) && heroVideo.duration > 0) {
            heroVideo.currentTime = heroVideo.duration;
        }
    });
}

// ------------------------------------------------------------------
// Custom Cursor Logic
// ------------------------------------------------------------------
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
    // Initial setup to center
    gsap.set([cursorDot, cursorOutline], { xPercent: -50, yPercent: -50 });

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Dot follows instantly
        gsap.to(cursorDot, {
            x: mouseX,
            y: mouseY,
            duration: 0.1,
            ease: 'power2.out'
        });

        // Outline lags slightly
        gsap.to(cursorOutline, {
            x: mouseX,
            y: mouseY,
            duration: 0.5,
            ease: 'power2.out'
        });
    });

    // Hover States
    const hoverTriggers = document.querySelectorAll('.hover-trigger');
    hoverTriggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        trigger.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
}

// ------------------------------------------------------------------
// Scroll Reveal Animations
// ------------------------------------------------------------------

// Simple Upward Fade
gsap.utils.toArray('.scroll-reveal').forEach(el => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Split Text Reveal (About Section)
if (document.querySelector('.split-text-reveal')) {
    // 1. Prepare the text
    splitTextIntoSpans('.split-text-reveal');

    // 2. Animate the chars
    gsap.to('.split-text-reveal .char', {
        scrollTrigger: {
            trigger: '.split-text-reveal',
            start: 'top 80%',
            end: 'bottom 50%',
            scrub: 1
        },
        y: 0,
        opacity: 1,
        stagger: 0.05,
        ease: 'power2.out'
    });
}

// ------------------------------------------------------------------
// Horizontal Scroll (Projects)
// ------------------------------------------------------------------
const projectsContainer = document.querySelector('.projects-container');

if (projectsContainer) {
    // Calculate scroll amount: Width of container minus Viewport width
    function getScrollAmount() {
        return -(projectsContainer.scrollWidth - window.innerWidth);
    }

    const tween = gsap.to(projectsContainer, {
        x: getScrollAmount,
        ease: "none",
    });

    ScrollTrigger.create({
        trigger: "#projects",
        start: "top top",
        end: () => `+=${projectsContainer.scrollWidth - window.innerWidth}`,
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true
    });
}

// ------------------------------------------------------------------
// Services Stagger
// ------------------------------------------------------------------
if (document.querySelector('#services')) {
    gsap.from('.service-item', {
        scrollTrigger: {
            trigger: '#services',
            start: 'top 75%'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out'
    });
}
