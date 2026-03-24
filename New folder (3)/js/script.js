/* ==========================================
   PORTFOLIO WEBSITE - MAIN SCRIPTS
   ========================================== */

// ============ DOM ELEMENTS ============
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

// ============ PRELOADER ============
// Hide preloader after page load
window.addEventListener('load', () => {
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

// ============ NAVIGATION ============

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - navbar.offsetHeight;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link based on scroll position
window.addEventListener('scroll', () => {
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ============ INTERSECTION OBSERVER FOR ANIMATIONS ============
// Trigger animations when elements come into view

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and elements for animation
document.querySelectorAll('.project-card, .testimonial-card, .skill-item, .info-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============ CONTACT FORM VALIDATION & SUBMISSION ============

// Validation rules
const validationRules = {
    name: {
        required: true,
        minLength: 2,
        pattern: /^[a-zA-Z\s'-]+$/,
        errorMessages: {
            required: 'Name is required',
            minLength: 'Name must be at least 2 characters',
            pattern: 'Name can only contain letters, spaces, hyphens, and apostrophes'
        }
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        errorMessages: {
            required: 'Email is required',
            pattern: 'Please enter a valid email address'
        }
    },
    subject: {
        required: true,
        minLength: 5,
        maxLength: 100,
        errorMessages: {
            required: 'Subject is required',
            minLength: 'Subject must be at least 5 characters',
            maxLength: 'Subject must not exceed 100 characters'
        }
    },
    message: {
        required: true,
        minLength: 10,
        maxLength: 5000,
        errorMessages: {
            required: 'Message is required',
            minLength: 'Message must be at least 10 characters',
            maxLength: 'Message must not exceed 5000 characters'
        }
    }
};

// Validation function
function validateField(fieldName, fieldValue) {
    const rules = validationRules[fieldName];
    
    if (!rules) return null;
    
    // Check required
    if (rules.required && !fieldValue.trim()) {
        return rules.errorMessages.required;
    }
    
    // Check min length
    if (rules.minLength && fieldValue.length < rules.minLength) {
        return rules.errorMessages.minLength;
    }
    
    // Check max length
    if (rules.maxLength && fieldValue.length > rules.maxLength) {
        return rules.errorMessages.maxLength;
    }
    
    // Check pattern
    if (rules.pattern && !rules.pattern.test(fieldValue)) {
        return rules.errorMessages.pattern;
    }
    
    return null;
}

// Real-time validation
document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
    field.addEventListener('blur', () => {
        validateAndShowError(field);
    });
    
    field.addEventListener('input', () => {
        if (field.classList.contains('error')) {
            validateAndShowError(field);
        }
    });
});

// Validate and display error
function validateAndShowError(field) {
    const fieldName = field.name;
    const fieldValue = field.value;
    const error = validateField(fieldName, fieldValue);
    const errorElement = document.getElementById(`${fieldName}Error`);
    
    if (error) {
        field.classList.add('error');
        errorElement.textContent = error;
        errorElement.classList.add('show');
        return false;
    } else {
        field.classList.remove('error');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
        return true;
    }
}

// Form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Clear previous status messages
    formStatus.textContent = '';
    formStatus.className = '';
    
    // Validate all fields
    const fields = contactForm.querySelectorAll('input, textarea');
    let isFormValid = true;
    
    fields.forEach(field => {
        if (!validateAndShowError(field)) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        return;
    }
    
    // Get form data
    const formData = new FormData(contactForm);
    
    // Try to submit to Netlify Forms
    try {
        const response = await fetch('/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams(formData)
        });
        
        if (response.ok) {
            // Success message
            formStatus.textContent = '✓ Thank you! Your message has been sent successfully. I\'ll get back to you soon.';
            formStatus.classList.add('success');
            
            // Reset form
            contactForm.reset();
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = '';
            }, 5000);
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        // Error message
        console.error('Error submitting form:', error);
        formStatus.textContent = '✗ There was an error sending your message. Please try again or contact me directly at hello@yourname.com';
        formStatus.classList.add('error');
    }
});

// ============ SMOOTH SCROLL BEHAVIOR ============
// Enhanced smooth scroll with offset

function smoothScrollToElement(element, offset = 70) {
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - offset;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// ============ UTILITY FUNCTIONS ============

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============ PROJECT CARD INTERACTIONS ============

// Add click handlers to project cards
document.querySelectorAll('.project-card').forEach(card => {
    const link = card.querySelector('a.btn-light');
    
    if (link) {
        card.style.cursor = 'pointer';
        
        link.addEventListener('click', (e) => {
            // You can add modal functionality here
            console.log('Project link clicked:', link.href);
            // For now, just open the link in a new tab
            if (link.href && link.href !== '#') {
                e.preventDefault();
                // Could add modal here instead
            }
        });
    }
});

// ============ TEXT COUNTER FOR TEXTAREA ============

const messageField = document.getElementById('message');
if (messageField) {
    messageField.addEventListener('input', () => {
        const maxLength = validationRules.message.maxLength;
        const currentLength = messageField.value.length;
        const remaining = maxLength - currentLength;
        
        // You could display character count here if desired
        console.log(`Characters: ${currentLength}/${maxLength}`);
    });
}

// ============ ACCESSIBILITY IMPROVEMENTS ============

// Add focus styles dynamically
document.querySelectorAll('a, button, input, textarea').forEach(element => {
    element.addEventListener('focus', () => {
        element.style.outline = 'none';
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Navigate with Tab
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============ SKIP TO CONTENT LINK (for accessibility) ============

// Create skip to content link if it doesn't exist
if (!document.querySelector('.skip-to-content')) {
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-to-content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #0066ff;
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.prepend(skipLink);
}

// ============ PERFORMANCE OPTIMIZATIONS ============

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Preload critical images
function preloadImage(url) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = url;
    document.head.appendChild(link);
}

// ============ VIEWPORT HEIGHT FIX FOR MOBILE ============

function setViewportHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', debounce(setViewportHeight, 250));
setViewportHeight();

// ============ INITIALIZE ON DOM READY ============

document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website initialized');
    
    // Initial nav link update
    updateActiveNavLink();
    
    // Add any other initialization logic here
    initializeWebsite();
});

// Main initialization function
function initializeWebsite() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.documentElement.style.setProperty('--transition-fast', '0ms');
        document.documentElement.style.setProperty('--transition-normal', '0ms');
        document.documentElement.style.setProperty('--transition-slow', '0ms');
    }
    
    // Log initialization
    console.log('Website fully initialized');
}

// ============ SERVICE WORKER (Optional for PWA) ============

// Uncomment to enable service worker for PWA functionality
/*
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(registration => {
            console.log('Service Worker registered:', registration);
        })
        .catch(error => {
            console.log('Service Worker registration failed:', error);
        });
}
*/

// ============ ERROR HANDLING ============

// Global error handler
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Could send error to logging service
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // Could send error to logging service
});

// ============ DEVELOPMENT UTILITIES ============

// Log performance metrics in development
if (process.env.NODE_ENV === 'development') {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page Load Time:', pageLoadTime + 'ms');
    });
}
