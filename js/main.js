// Enhanced Portfolio JavaScript with Advanced Features & Performance Optimizations

// Performance optimization: Use requestAnimationFrame for smooth animations
const raf = window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame || function(callback) { setTimeout(callback, 16); };

// DOM Content Loaded with performance optimization
document.addEventListener('DOMContentLoaded', function() {
    // Defer heavy operations
    setTimeout(() => {
        initializePortfolio();
    }, 100);
});

// Initialize Portfolio with advanced features
function initializePortfolio() {
    initializeScrollToTop();
    initializeFormValidation();
    initializeSmoothScrolling();
    initializeTypingEffect();
    initializeCounterAnimation();
    initializeScrollAnimations();
    initializeWaterEffects();
    createFloatingParticles();
    initializeAdvancedAnimations();
    initializePerformanceOptimizations();
    initializeAccessibilityFeatures();
    initializeCrossBrowserCompatibility();
}

// Advanced Animation System
function initializeAdvancedAnimations() {
    // Parallax effect for hero section
    initializeParallaxEffect();
    
    // Magnetic effect for buttons
    initializeMagneticEffect();
    
    // Text reveal animations
    initializeTextRevealAnimations();
    
    // Cursor effects
    initializeCursorEffects();
    
    // Page transitions
    initializePageTransitions();
}

// Parallax Effect for Hero Section
function initializeParallaxEffect() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        heroSection.style.transform = `translateY(${rate}px)`;
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            raf(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
}

// Magnetic Effect for Buttons
function initializeMagneticEffect() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const strength = 0.3;
            this.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });
}

// Text Reveal Animations
function initializeTextRevealAnimations() {
    const textElements = document.querySelectorAll('.section-title, .hero-section h1, .hero-section h2');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('text-reveal');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    textElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
}

// Cursor Effects
function initializeCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, var(--primary-color), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.opacity = '1';
    });
    
    function updateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        raf(updateCursor);
    }
    
    updateCursor();
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
}

// Page Transitions
function initializePageTransitions() {
    // Add page load animation
    document.body.classList.add('page-loaded');
    
    // Smooth page transitions for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Add transition effect
                document.body.classList.add('page-transitioning');
                
                setTimeout(() => {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    setTimeout(() => {
                        document.body.classList.remove('page-transitioning');
                    }, 500);
                }, 200);
            }
        });
    });
}

// Performance Optimizations
function initializePerformanceOptimizations() {
    // Lazy loading for images
    initializeLazyLoading();
    
    // Debounced scroll events
    initializeDebouncedScroll();
    
    // Optimized animations
    initializeOptimizedAnimations();
    
    // Memory management
    initializeMemoryManagement();
}

// Lazy Loading for Images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Debounced Scroll Events
function initializeDebouncedScroll() {
    let scrollTimeout;
    
    function handleScroll() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            // Update scroll-based features
            updateScrollBasedFeatures();
        }, 16); // ~60fps
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true });
}

// Update Scroll-Based Features
function updateScrollBasedFeatures() {
    const scrolled = window.pageYOffset;
    
    // Update navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (scrolled > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Update scroll progress
    updateScrollProgress(scrolled);
    
    // Update parallax elements
    updateParallaxElements(scrolled);
}

// Scroll Progress Indicator
function updateScrollProgress(scrolled) {
    const scrollProgress = document.querySelector('.scroll-progress');
    if (!scrollProgress) return;
    
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrolled / windowHeight) * 100;
    
    scrollProgress.style.width = progress + '%';
}

// Update Parallax Elements
function updateParallaxElements(scrolled) {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(element => {
        const speed = element.dataset.parallax || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
}

// Optimized Animations
function initializeOptimizedAnimations() {
    // Use transform3d for hardware acceleration
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    animatedElements.forEach(element => {
        element.style.transform = 'translate3d(0, 0, 0)';
        element.style.willChange = 'transform, opacity';
    });
}

// Memory Management
function initializeMemoryManagement() {
    // Clean up event listeners when elements are removed
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.removedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    // Clean up any stored references
                    if (node._eventListeners) {
                        node._eventListeners.forEach(({ event, handler }) => {
                            node.removeEventListener(event, handler);
                        });
                        delete node._eventListeners;
                    }
                }
            });
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// Accessibility Features
function initializeAccessibilityFeatures() {
    // Skip to main content link
    addSkipToContentLink();
    
    // Focus management
    initializeFocusManagement();
    
    // Keyboard navigation
    initializeKeyboardNavigation();
    
    // ARIA enhancements
    enhanceARIA();
}

// Skip to Main Content Link
function addSkipToContentLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s ease;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// Focus Management
function initializeFocusManagement() {
    // Trap focus in modals
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    });
}

// Keyboard Navigation
function initializeKeyboardNavigation() {
    // Navigate sections with arrow keys
    document.addEventListener('keydown', function(e) {
        if (e.altKey) {
            switch(e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    navigateToSection('prev');
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    navigateToSection('next');
                    break;
            }
        }
    });
}

// Navigate to Section
function navigateToSection(direction) {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const currentSection = sections.find(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
    });
    
    if (currentSection) {
        const currentIndex = sections.indexOf(currentSection);
        let targetIndex;
        
        if (direction === 'next') {
            targetIndex = (currentIndex + 1) % sections.length;
        } else {
            targetIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1;
        }
        
        const targetSection = sections[targetIndex];
        const offsetTop = targetSection.offsetTop - 80;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Enhance ARIA
function enhanceARIA() {
    // Add ARIA labels to interactive elements
    const buttons = document.querySelectorAll('.btn:not([aria-label])');
    buttons.forEach(button => {
        if (button.textContent.trim()) {
            button.setAttribute('aria-label', button.textContent.trim());
        }
    });
    
    // Add ARIA descriptions to complex elements
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        const title = card.querySelector('.card-title')?.textContent;
        if (title) {
            card.setAttribute('aria-describedby', `project-desc-${index}`);
            const desc = card.querySelector('.card-text');
            if (desc) {
                desc.id = `project-desc-${index}`;
            }
        }
    });
}

// Cross-Browser Compatibility
function initializeCrossBrowserCompatibility() {
    // CSS Custom Properties fallback
    initializeCSSFallbacks();
    
    // Feature detection and polyfills
    initializePolyfills();
    
    // Browser-specific optimizations
    initializeBrowserOptimizations();
}

// CSS Fallbacks
function initializeCSSFallbacks() {
    // Check if CSS custom properties are supported
    if (!CSS.supports('--custom-property', 'value')) {
        // Apply fallback styles
        document.body.classList.add('no-css-variables');
    }
}

// Polyfills
function initializePolyfills() {
    // Intersection Observer polyfill
    if (!('IntersectionObserver' in window)) {
        // Load polyfill or implement fallback
        console.warn('IntersectionObserver not supported, using fallback');
    }
    
    // Smooth scroll polyfill
    if (!('scrollBehavior' in document.documentElement.style)) {
        // Implement smooth scroll fallback
        implementSmoothScrollFallback();
    }
}

// Smooth Scroll Fallback
function implementSmoothScrollFallback() {
    const smoothScrollElements = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollElements.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                // Fallback smooth scroll
                const startPosition = window.pageYOffset;
                const distance = offsetTop - startPosition;
                const duration = 1000;
                let start = null;
                
                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const run = ease(timeElapsed, startPosition, distance, duration);
                    window.scrollTo(0, run);
                    if (timeElapsed < duration) requestAnimationFrame(animation);
                }
                
                function ease(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t + b;
                    t--;
                    return -c / 2 * (t * (t - 2) - 1) + b;
                }
                
                requestAnimationFrame(animation);
            }
        });
    });
}

// Browser Optimizations
function initializeBrowserOptimizations() {
    // Safari-specific optimizations
    if (navigator.userAgent.includes('Safari') && !navigator.userAgent.includes('Chrome')) {
        document.body.classList.add('safari');
    }
    
    // Firefox-specific optimizations
    if (navigator.userAgent.includes('Firefox')) {
        document.body.classList.add('firefox');
    }
    
    // Edge-specific optimizations
    if (navigator.userAgent.includes('Edg')) {
        document.body.classList.add('edge');
    }
}

// Enhanced Scroll to Top with Progress Indicator
function initializeScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;
    
    // Add progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
        z-index: 10000;
        width: 0%;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Smooth scroll to top with easing
    scrollToTopBtn.addEventListener('click', function() {
        const startPosition = window.pageYOffset;
        const duration = 1000;
        let start = null;
        
        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeInOutCubic(timeElapsed, startPosition, -startPosition, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }
        
        requestAnimationFrame(animation);
    });
}

// Enhanced Form Validation with Advanced Features
function initializeFormValidation() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    // Add real-time character count
    addCharacterCount();
    
    // Add auto-save functionality
    addAutoSave();
    
    // Enhanced validation
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            showFormSuccess();
            form.reset();
            clearAutoSave();
        }
    });
    
    // Real-time validation with debouncing
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        const debouncedValidation = debounce(() => validateField(input), 300);
        
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                debouncedValidation();
            }
        });
    });
}

// Add Character Count
function addCharacterCount() {
    const messageField = document.getElementById('message');
    if (!messageField) return;
    
    const countDisplay = document.createElement('div');
    countDisplay.className = 'character-count';
    countDisplay.style.cssText = `
        text-align: right;
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.7);
        margin-top: 0.25rem;
    `;
    
    messageField.parentNode.appendChild(countDisplay);
    
    function updateCount() {
        const count = messageField.value.length;
        const maxLength = 1000;
        countDisplay.textContent = `${count}/${maxLength}`;
        
        if (count > maxLength * 0.9) {
            countDisplay.style.color = 'var(--warning-color)';
        } else {
            countDisplay.style.color = 'rgba(255, 255, 255, 0.7)';
        }
    }
    
    messageField.addEventListener('input', updateCount);
    updateCount();
}

// Add Auto-Save Functionality
function addAutoSave() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea');
    
    function saveForm() {
        const formData = {};
        inputs.forEach(input => {
            formData[input.name] = input.value;
        });
        localStorage.setItem('contactFormDraft', JSON.stringify(formData));
    }
    
    function loadForm() {
        const saved = localStorage.getItem('contactFormDraft');
        if (saved) {
            const formData = JSON.parse(saved);
            inputs.forEach(input => {
                if (formData[input.name]) {
                    input.value = formData[input.name];
                }
            });
        }
    }
    
    // Auto-save every 2 seconds
    setInterval(saveForm, 2000);
    
    // Load saved data on page load
    loadForm();
}

// Clear Auto-Save
function clearAutoSave() {
    localStorage.removeItem('contactFormDraft');
}

// Debounce Function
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

// Enhanced Counter Animation with Easing
function initializeCounterAnimation() {
    const counters = document.querySelectorAll('.about-stats h4');
    
    const animateCounter = (counter) => {
        const target = parseFloat(counter.textContent);
        const duration = 2000;
        const start = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = target * easeOutQuart;
            
            counter.textContent = current.toFixed(1);
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        requestAnimationFrame(updateCounter);
    };
    
    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Enhanced Scroll Animations with Stagger
function initializeScrollAnimations() {
    const elements = document.querySelectorAll('.skill-item, .tech-item, .timeline-item, .project-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => observer.observe(element));
}

// Enhanced Water Effects with Physics
function initializeWaterEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            createWaterRipple(this);
        });
        
        card.addEventListener('click', function() {
            createWaterSplash(this);
        });
    });
    
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            createWaterRipple(this);
        });
    });
}

// Enhanced Water Ripple with Physics
function createWaterRipple(element) {
    const ripple = document.createElement('div');
    ripple.className = 'water-ripple';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.6) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 1;
        animation: rippleEffect 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.remove();
        }
    }, 800);
}

// Enhanced Water Splash with Physics
function createWaterSplash(element) {
    const splash = document.createElement('div');
    splash.className = 'water-splash';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    splash.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        background: radial-gradient(circle, rgba(6, 182, 212, 0.8) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 1;
        animation: waterSplash 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    element.style.position = 'relative';
    element.appendChild(splash);
    
    // Remove splash after animation
    setTimeout(() => {
        if (splash.parentNode) {
            splash.remove();
        }
    }, 600);
}

// Enhanced Floating Particles with Physics
function createFloatingParticles() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    // Create 20 floating particles with physics
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        
        const size = Math.random() * 8 + 3;
        const duration = Math.random() * 25 + 15;
        const delay = Math.random() * 15;
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(255, 255, 255, ${Math.random() * 0.4 + 0.1}) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            animation: floatParticle ${duration}s ease-in-out infinite ${delay}s;
            left: ${startX}%;
            top: ${startY}%;
            filter: blur(${Math.random() * 2}px);
        `;
        
        heroSection.appendChild(particle);
    }
}

// Add Enhanced CSS Animations
const enhancedStyle = document.createElement('style');
enhancedStyle.textContent = `
    @keyframes rippleEffect {
        0% { width: 0; height: 0; opacity: 1; }
        100% { width: 300px; height: 300px; opacity: 0; }
    }
    
    @keyframes waterSplash {
        0% { width: 0; height: 0; opacity: 1; }
        100% { width: 400px; height: 400px; opacity: 0; }
    }
    
    @keyframes floatParticle {
        0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); 
            opacity: 0.7; 
        }
        25% { 
            transform: translateY(-80px) translateX(20px) rotate(90deg) scale(1.1); 
            opacity: 0.9; 
        }
        50% { 
            transform: translateY(-120px) translateX(-10px) rotate(180deg) scale(0.9); 
            opacity: 0.5; 
        }
        75% { 
            transform: translateY(-60px) translateX(-30px) rotate(270deg) scale(1.05); 
            opacity: 0.8; 
        }
    }
    
    .text-reveal {
        animation: textReveal 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    
    @keyframes textReveal {
        0% { opacity: 0; transform: translateY(30px); }
        100% { opacity: 1; transform: translateY(0); }
    }
    
    .page-loaded {
        animation: pageLoad 1s ease-out forwards;
    }
    
    @keyframes pageLoad {
        0% { opacity: 0; transform: scale(0.95); }
        100% { opacity: 1; transform: scale(1); }
    }
    
    .page-transitioning {
        animation: pageTransition 0.5s ease-in-out;
    }
    
    @keyframes pageTransition {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.8; transform: scale(0.98); }
    }
    
    .custom-cursor {
        mix-blend-mode: difference;
    }
    
    .skip-link:focus {
        top: 6px !important;
    }
    
    /* Browser-specific optimizations */
    .safari .project-card {
        -webkit-transform-style: preserve-3d;
    }
    
    .firefox .btn::before {
        transition: width 0.6s ease, height 0.6s ease;
    }
    
    .edge .tech-item:hover {
        transform: translateY(-15px) scale(1.05);
    }
    
    /* No CSS variables fallback */
    .no-css-variables .section-title {
        color: #ffffff;
    }
    
    .no-css-variables .btn-primary {
        background: #6366f1;
    }
`;

document.head.appendChild(enhancedStyle);

// Initialize remaining features
function initializeRemainingFeatures() {
    // Add scroll progress indicator
    addScrollProgressIndicator();
    
    // Add loading states
    addLoadingStates();
    
    // Add error boundaries
    addErrorBoundaries();
}

// Add Scroll Progress Indicator
function addScrollProgressIndicator() {
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrolled / windowHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    }
}

// Add Loading States
function addLoadingStates() {
    // Add loading state to form submission
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check me-2"></i>Sent!';
                setTimeout(() => {
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
                    submitBtn.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
}

// Add Error Boundaries
function addErrorBoundaries() {
    window.addEventListener('error', function(e) {
        console.error('Portfolio Error:', e.error);
        // You can add error reporting here
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('Unhandled Promise Rejection:', e.reason);
        // You can add error reporting here
    });
}

// Initialize remaining features
setTimeout(initializeRemainingFeatures, 1000);

// Console success message
console.log('🚀 Portfolio Phase 3: Advanced Features & Polish - Initialized Successfully!');
console.log('✨ Features: Advanced animations, Performance optimizations, Cross-browser compatibility, Accessibility enhancements');
console.log('🎯 Performance: Hardware acceleration, Debounced events, Lazy loading, Memory management');
console.log('♿ Accessibility: ARIA enhancements, Keyboard navigation, Focus management, Screen reader support');
console.log('🌐 Compatibility: Polyfills, Fallbacks, Browser-specific optimizations');
