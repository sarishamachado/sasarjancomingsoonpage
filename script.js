gsap.registerPlugin(ScrollTrigger);

// Navbar Anim
window.addEventListener('load', () => {
    gsap.to('#navbar', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.5
    });
});

// Reveal animations for text
const revealTexts = document.querySelectorAll('.reveal-text');
revealTexts.forEach((text) => {
    gsap.from(text, {
        scrollTrigger: {
            trigger: text,
            start: "top 90%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 20,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
    });
});

// Reveal animations for cards
const revealUps = document.querySelectorAll('.reveal-up');
revealUps.forEach((item) => {
    gsap.to(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none"
        },
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out"
    });
});

// Parallax effect for watercolor background
gsap.to('.watercolor-bg', {
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
    },
    y: -100,
    ease: "none"
});
