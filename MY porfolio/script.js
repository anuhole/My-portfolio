// Scroll animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // animate once
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.hidden').forEach(el => observer.observe(el));

// Smooth scroll
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });

        // Close mobile menu if open
        const navMenu = document.querySelector('nav ul');
        if(navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
        }
    });
});

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});

// Animate skill bars
window.addEventListener('scroll', () => {
    document.querySelectorAll('.progress').forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50){
            bar.style.width = bar.getAttribute('data-width');
        }
    });
});
