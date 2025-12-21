// Navigation functionality
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animated counter for statistics
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate counters when stats section is visible
            if (entry.target.classList.contains('stat-number')) {
                if (!entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    animateCounter(entry.target);
                }
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.stat-card, .event-card, .service-card, .about-text, .contact-info, .contact-form');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Observe stat numbers separately
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
});

// Sample events data
const eventsData = [
    {
        date: 'March 15, 2024',
        title: 'Hip-Hop Underground Showcase',
        type: 'Hip-Hop',
        description: 'An electrifying night featuring the best underground hip-hop artists. Raw talent, powerful performances, and authentic culture.',
        icon: '🎤'
    },
    {
        date: 'March 22, 2024',
        title: 'EDM Night: Electric Dreams',
        type: 'EDM',
        description: 'High-energy electronic dance music with top DJs and immersive visuals. Get ready for an unforgettable night of beats.',
        icon: '🎧'
    },
    {
        date: 'April 5, 2024',
        title: 'Fashion Forward: Spring Collection',
        type: 'Fashion Show',
        description: 'Cutting-edge fashion showcase featuring emerging designers. Where style meets underground culture.',
        icon: '👗'
    },
    {
        date: 'April 12, 2024',
        title: 'Hip-Hop vs EDM: The Battle',
        type: 'Mixed',
        description: 'A unique event blending hip-hop and EDM performances. Two genres, one incredible night.',
        icon: '🎵'
    },
    {
        date: 'April 20, 2024',
        title: 'Underground Fashion Week',
        type: 'Fashion Show',
        description: 'A week-long celebration of underground fashion. Multiple designers, multiple shows, one amazing experience.',
        icon: '✨'
    },
    {
        date: 'May 1, 2024',
        title: 'EDM Festival: Neon Nights',
        type: 'EDM',
        description: 'All-night EDM festival with multiple stages, world-class DJs, and stunning light shows.',
        icon: '🌃'
    }
];

// Render events
function renderEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    
    eventsData.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card fade-in';
        
        eventCard.innerHTML = `
            <div class="event-image">${event.icon}</div>
            <div class="event-content">
                <div class="event-date">${event.date}</div>
                <h3 class="event-title">${event.title}</h3>
                <span class="event-type">${event.type}</span>
                <p class="event-description">${event.description}</p>
                <a href="#contact" class="event-link">Get Tickets →</a>
            </div>
        `;
        
        eventsGrid.appendChild(eventCard);
        observer.observe(eventCard);
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData);
    
    // Show success message
    alert('Thank you for your message! We\'ll get back to you soon.');
    
    // Reset form
    contactForm.reset();
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
    
    // Set active nav link based on scroll position
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 100) {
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
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / 800;
    }
});

// Add active state to navigation links
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

