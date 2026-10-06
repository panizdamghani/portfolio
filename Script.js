window.addEventListener('load', function () {
    particlesJS("particles-js", {
        particles: {
            number: { value: 80 },
            color: { value: "#f0abfc" },
            shape: { type: "circle" },
            opacity: { value: 0.4 },
            size: { value: 2 },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#f0abfc",
                opacity: 0.2,
                width: 1
            },
            move: { enable: true, speed: 1.5 }
        },
        interactivity: {
            events: { onhover: { enable: true, mode: "grab" } }
        }
    });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
    });
});