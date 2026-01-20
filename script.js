// ======================
// Preloader
// ======================

window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 800);
    }, 1500);
});

// ======================
// Navigation
// ======================

const nav = document.getElementById('nav');
const navToggle = document.querySelector('.nav-toggle');
const navCenter = document.querySelector('.nav-center');
const navOverlay = document.querySelector('.nav-overlay');

// Sophisticated scroll effect with threshold
let lastScroll = 0;
let scrollThreshold = 50;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > scrollThreshold) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle with overlay
if (navToggle && navCenter) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navCenter.classList.toggle('active');
        navOverlay.classList.toggle('active');
        document.body.style.overflow = navCenter.classList.contains('active') ? 'hidden' : '';
    });
}

// Close mobile menu when clicking overlay
if (navOverlay) {
    navOverlay.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navCenter.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navCenter) navCenter.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ======================
// Smooth Scroll
// ======================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ======================
// Advanced Scroll Animations
// ======================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-up elements
document.querySelectorAll('.fade-up').forEach(element => {
    fadeObserver.observe(element);
});

// ======================
// Property Card Interactions
// ======================

const propertyCards = document.querySelectorAll('.property-featured');

propertyCards.forEach((card, index) => {
    // Staggered reveal
    card.style.transitionDelay = `${index * 0.2}s`;
    
    // Advanced parallax on images
    const image = card.querySelector('.property-image-wrapper img');
    if (image) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 30;
            const rotateY = (centerX - x) / 30;
            
            image.style.transform = `scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            image.style.transform = 'scale(1) rotateX(0) rotateY(0)';
        });
    }
});

// ======================
// Form Handling
// ======================

const contactForm = document.querySelector('.contact-form-refined');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const firstName = document.getElementById('firstName')?.value;
        const lastName = document.getElementById('lastName')?.value;
        const email = document.getElementById('email')?.value;
        const phone = document.getElementById('phone')?.value;
        const interest = document.getElementById('interest')?.value;
        const message = document.getElementById('message')?.value;
        
        // Validation
        if (!firstName || !lastName || !email || !message) {
            showNotification('Please complete all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Submit animation
        const submitButton = contactForm.querySelector('.submit-refined');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;
        submitButton.style.opacity = '0.6';
        
        // Simulate submission
        setTimeout(() => {
            showNotification('Thank you for your inquiry. We will be in touch shortly.', 'success');
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.style.opacity = '1';
        }, 1800);
    });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 120px;
        right: 50px;
        padding: 1.5rem 2.5rem;
        background-color: ${type === 'success' ? 'var(--color-charcoal)' : '#c53030'};
        color: var(--color-white);
        font-size: 0.875rem;
        letter-spacing: 0.05em;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateY(-20px);
        transition: all 0.4s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 400);
    }, 4000);
}

// ======================
// Parallax Effects
// ======================

const heroImage = document.querySelector('.hero-image-inner');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    // Hero parallax
    if (heroImage && scrolled < windowHeight) {
        const parallax = scrolled * 0.3;
        heroImage.style.transform = `scale(1.08) translateY(${parallax}px)`;
    }
    
    // Property images subtle parallax
    const properties = document.querySelectorAll('.property-featured');
    properties.forEach(property => {
        const rect = property.getBoundingClientRect();
        const isVisible = rect.top < windowHeight && rect.bottom > 0;
        
        if (isVisible) {
            const img = property.querySelector('.property-image-wrapper img');
            if (img) {
                const speed = 0.05;
                const yPos = -(rect.top * speed);
                img.style.transform = `translateY(${yPos}px) scale(1.05)`;
            }
        }
    });
});

// ======================
// Counter Animations
// ======================

function animateCounter(element, target, duration = 2000, suffix = '') {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format based on value
        if (suffix === 'B') {
            element.textContent = '$' + current.toFixed(1) + 'B';
        } else if (suffix === 'M') {
            element.textContent = '$' + current.toFixed(1) + 'M';
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observe metrics and animate
const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const metrics = entry.target.querySelectorAll('.metric-number');
            metrics.forEach(metric => {
                const text = metric.textContent;
                if (text.includes('$3.2B')) {
                    animateCounter(metric, 3.2, 2500, 'B');
                } else if (text.includes('28')) {
                    animateCounter(metric, 28, 2000);
                } else if (text.includes('147')) {
                    animateCounter(metric, 147, 2500);
                }
            });
            
            // Hero info counters
            const heroInfo = document.querySelectorAll('.info-value');
            heroInfo.forEach(info => {
                const text = info.textContent;
                if (text.includes('$3.2B')) {
                    animateCounter(info, 3.2, 2000, 'B');
                } else if (text.includes('47')) {
                    animateCounter(info, 47, 1500);
                }
            });
            
            metricsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const counselSection = document.querySelector('.counsel-metrics');
if (counselSection) {
    metricsObserver.observe(counselSection);
}

const heroInfoSection = document.querySelector('.hero-info');
if (heroInfoSection) {
    metricsObserver.observe(heroInfoSection);
}

// ======================
// Custom Cursor (Desktop)
// ======================

if (window.innerWidth >= 1024) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'cursor-follower';
    document.body.appendChild(cursorFollower);
    
    // Add cursor styles
    const cursorStyles = document.createElement('style');
    cursorStyles.textContent = `
        .custom-cursor {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: var(--color-charcoal);
            position: fixed;
            pointer-events: none;
            z-index: 10001;
            transition: transform 0.15s ease, opacity 0.15s ease;
            opacity: 0;
        }
        
        .cursor-follower {
            width: 40px;
            height: 40px;
            border: 1px solid var(--color-charcoal);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 10000;
            transition: all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            opacity: 0;
        }
        
        body.cursor-active .custom-cursor,
        body.cursor-active .cursor-follower {
            opacity: 1;
        }
        
        body.cursor-hover .cursor-follower {
            transform: scale(1.6);
            background-color: rgba(43, 42, 39, 0.05);
            border-color: var(--color-accent);
        }
        
        body.cursor-hover .custom-cursor {
            transform: scale(1.5);
            background-color: var(--color-accent);
        }
    `;
    document.head.appendChild(cursorStyles);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        document.body.classList.add('cursor-active');
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.25;
        cursorY += (mouseY - cursorY) * 0.25;
        
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        cursorFollower.style.left = (followerX - 20) + 'px';
        cursorFollower.style.top = (followerY - 20) + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Hover effects
    const interactiveElements = document.querySelectorAll('a, button, .property-featured, input, textarea, select');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });
}

// ======================
// Performance
// ======================

// Lazy load images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

document.querySelectorAll('img').forEach(img => imageObserver.observe(img));

// Debounce scroll
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll operations
    });
}, { passive: true });

console.log('%cMaison Noir', 'font-size: 24px; font-weight: 300; letter-spacing: 0.2em; color: #2b2a27;');
console.log('%cExceptional Properties Since 1998', 'font-size: 12px; color: #706d65;');
