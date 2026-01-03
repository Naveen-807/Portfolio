// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.project-card, .achievement-card, .about-point').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animate-in class styles
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Stagger animation for project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
});

// Stagger animation for achievement cards
const achievementCards = document.querySelectorAll('.achievement-card');
achievementCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
});

// Badge floating animation
const badgeCard = document.querySelector('.badge-card');
if (badgeCard) {
    let floatY = 0;
    let floatDirection = 1;
    
    function floatAnimation() {
        floatY += 0.05 * floatDirection;
        if (floatY > 5) floatDirection = -1;
        if (floatY < -5) floatDirection = 1;
        badgeCard.style.transform = `translateY(${floatY}px)`;
        requestAnimationFrame(floatAnimation);
    }
    
    floatAnimation();
}

// Typing effect for hero (optional enhancement)
const heroHighlights = document.querySelectorAll('.highlight-purple, .highlight-violet');
heroHighlights.forEach(el => {
    el.style.opacity = '0';
    el.style.animation = 'fadeIn 0.5s ease forwards';
    el.style.animationDelay = '0.5s';
});

// Add fadeIn keyframes
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInStyle);

// Skills banner pause on hover
const skillsTrack = document.querySelector('.skills-track');
const skillsBanner = document.querySelector('.skills-banner');

if (skillsBanner && skillsTrack) {
    skillsBanner.addEventListener('mouseenter', () => {
        skillsTrack.style.animationPlayState = 'paused';
    });
    
    skillsBanner.addEventListener('mouseleave', () => {
        skillsTrack.style.animationPlayState = 'running';
    });
}

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active link style
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-links a.active {
        color: #7c3aed;
        font-weight: 600;
    }
`;
document.head.appendChild(activeStyle);

console.log('🚀 Naveen RS Portfolio loaded successfully!');
