// ============ THEME TOGGLE ============
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark theme
const currentTheme = localStorage.getItem('theme') || 'dark-theme';
document.body.classList.toggle('light-theme', currentTheme === 'light-theme');

themeToggle.addEventListener('click', () => {
    const isLightTheme = document.body.classList.toggle('light-theme');
    const theme = isLightTheme ? 'light-theme' : 'dark-theme';
    localStorage.setItem('theme', theme);
});

// ============ TYPING ANIMATION ============
function typeText(element, text, speed = 100) {
    element.innerHTML = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Trigger typing animation on page load
window.addEventListener('load', () => {
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const originalText = typingElement.textContent;
        typeText(typingElement, originalText, 80);
    }
});

// ============ ANIMATED PROGRESS BARS ============
const animateProgressBars = () => {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
            }
        });
    }, { threshold: 0.5 });
    
    progressFills.forEach(fill => observer.observe(fill));
};

animateProgressBars();

// Smooth scroll behavior for navigation links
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

// ============ ENHANCED FORM VALIDATION ============
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const nameInput = this.querySelector('input[type="text"]');
        const emailInput = this.querySelector('input[type="email"]');
        const messageInput = this.querySelector('textarea');
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        
        // Validation
        let isValid = true;
        let errors = [];
        
        if (!name || name.length < 2) {
            errors.push('Name must be at least 2 characters');
            isValid = false;
        }
        
        if (!email || !validateEmail(email)) {
            errors.push('Please enter a valid email');
            isValid = false;
        }
        
        if (!message || message.length < 10) {
            errors.push('Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Show success animation
            showNotification(`Thank you ${name}! Your message has been sent successfully. I'll get back to you soon at ${email}`, 'success');
            this.reset();
        } else {
            showNotification(errors.join('\n'), 'error');
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ============ INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Observe all cards and elements for animation
document.querySelectorAll('.skill-item, .project-card, .stat-box').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// ============ ACTIVE NAVIGATION LINK ON SCROLL ============
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add CSS for active state and notifications
const style = document.createElement('style');
style.innerHTML = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .notification {
        position: fixed;
        bottom: -100px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-size: 14px;
        z-index: 2000;
        transition: bottom 0.3s ease;
        max-width: 90%;
        text-align: center;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        white-space: pre-wrap;
        word-break: break-word;
    }
    
    .notification.show {
        bottom: 20px;
    }
    
    .notification-success {
        background: linear-gradient(135deg, #10b981, #059669);
    }
    
    .notification-error {
        background: linear-gradient(135deg, #ef4444, #dc2626);
    }
    
    .progress-fill.animated {
        animation: none;
    }
`;
document.head.appendChild(style);

// ============ PARALLAX EFFECT ON HERO ============
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ============ SMOOTH PAGE LOAD ============
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

console.log('🚀 Advanced Portfolio script loaded successfully!');
