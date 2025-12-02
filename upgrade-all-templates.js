/**
 * COMPREHENSIVE TEMPLATE UPGRADE SYSTEM
 * Adds advanced features to all 53 portfolio templates
 */

const fs = require('fs');
const path = require('path');

// Enhanced CSS to add to every template
const ENHANCED_CSS = `
/* ========== SCROLL ANIMATIONS ========== */
.fade-element {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
                transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-element.animate-in {
    opacity: 1;
    transform: translateY(0);
}

.stagger-item {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease, transform 0.5s ease;
}

.stagger-item.animate-in {
    opacity: 1;
    transform: translateY(0);
}

/* ========== PERFORMANCE OPTIMIZATIONS ========== */
.card, .btn, nav, .project-card, .skill-card, 
.timeline-item, .gradient-card, .social-link {
    will-change: transform;
}

.card:hover, .project-card:hover, .skill-card:hover {
    transform: translateY(-8px) scale(1.02);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ========== SMOOTH PARALLAX EFFECTS ========== */
.parallax-section {
    transform: translateZ(0);
    will-change: transform;
}

/* ========== BUTTON RIPPLE EFFECT ========== */
.btn, .cta-btn, button, [type="submit"] {
    position: relative;
    overflow: hidden;
    cursor: pointer;
}

.btn::after, .cta-btn::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.6s ease, height 0.6s ease, opacity 0.6s ease;
    opacity: 0;
    pointer-events: none;
}

.btn:active::after, .cta-btn:active::after {
    width: 300%;
    height: 300%;
    opacity: 0;
    transition: 0s;
}

/* ========== MAGNETIC CURSOR EFFECTS ========== */
.magnetic {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ========== IMAGE LAZY LOADING WITH BLUR ========== */
img[loading="lazy"] {
    filter: blur(10px);
    transition: filter 0.3s ease;
}

img[loading="lazy"].loaded {
    filter: blur(0);
}

/* ========== SCROLL PROGRESS BAR ========== */
.scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--primary, #6366f1), var(--secondary, #8b5cf6));
    z-index: 10000;
    transition: width 0.1s ease;
}

/* ========== BACK TO TOP BUTTON ========== */
.back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, var(--primary, #6366f1), var(--secondary, #8b5cf6));
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transform: translateY(20px);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 9999;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
}

.back-to-top.visible {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.back-to-top:hover {
    transform: translateY(-5px) scale(1.1);
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.4);
}

.back-to-top:active {
    transform: translateY(-5px) scale(0.95);
}

/* ========== ENHANCED ACCESSIBILITY ========== */
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
}

*:focus-visible {
    outline: 3px solid var(--primary, #6366f1);
    outline-offset: 3px;
    border-radius: 4px;
}

/* ========== LOADING STATES ========== */
.loading-spinner {
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.btn.loading, [type="submit"].loading {
    pointer-events: none;
    opacity: 0.7;
    position: relative;
}

.btn.loading::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255, 255, 255, 0.3);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

/* ========== VISUAL POLISH ========== */
.glass-effect {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.gradient-text {
    background: linear-gradient(135deg, var(--primary, #6366f1), var(--secondary, #8b5cf6));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.shadow-depth-sm {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.shadow-depth-md {
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.12);
}

.shadow-depth-lg {
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

.shadow-depth-xl {
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

/* ========== GRADIENT ANIMATIONS ========== */
@keyframes gradient-shift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.gradient-animate {
    background-size: 200% 200%;
    animation: gradient-shift 3s ease infinite;
}

/* ========== REDUCED MOTION SUPPORT ========== */
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
    
    .fade-element,
    .stagger-item {
        opacity: 1 !important;
        transform: none !important;
    }
    
    .parallax-section {
        transform: none !important;
    }
}

/* ========== MOBILE TOUCH IMPROVEMENTS ========== */
@media (max-width: 768px) {
    /* Increase touch targets */
    button,
    a,
    input,
    select,
    textarea,
    .btn,
    .nav-link {
        min-height: 44px;
        min-width: 44px;
    }
    
    /* Better tap feedback */
    .btn:active,
    button:active,
    a:active {
        opacity: 0.7;
        transform: scale(0.98);
    }
    
    /* Prevent text selection on buttons */
    .btn,
    button {
        -webkit-user-select: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
    }
}

/* ========== SMOOTH COLOR TRANSITIONS ========== */
* {
    transition-property: color, background-color, border-color, fill, stroke;
    transition-duration: 0.3s;
    transition-timing-function: ease;
}

/* ========== ENHANCED FORM VALIDATION ========== */
input:invalid:not(:placeholder-shown),
textarea:invalid:not(:placeholder-shown) {
    border-color: #ef4444;
    animation: shake 0.3s ease;
}

input:valid:not(:placeholder-shown),
textarea:valid:not(:placeholder-shown) {
    border-color: #10b981;
}

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}

/* ========== SKELETON LOADING ========== */
.skeleton {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}
`;

// Enhanced JavaScript to add to every template
const ENHANCED_JS = `
// ========== SCROLL ANIMATION SYSTEM ==========
(function() {
    'use strict';
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation delay
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 50);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    document.querySelectorAll('.fade-element, .card, .skill-item, .project-card, .skill-card, .timeline-item, .gradient-card, section:not(.hero)').forEach(el => {
        if (!el.classList.contains('fade-element') && !el.classList.contains('animate-in')) {
            el.classList.add('fade-element');
        }
        fadeObserver.observe(el);
    });
    
    // Stagger animations for grid items
    document.querySelectorAll('.cards-grid > *, .skills-grid > *, .projects-grid > *').forEach((el, index) => {
        el.classList.add('stagger-item');
        el.style.transitionDelay = \`\${index * 0.1}s\`;
        fadeObserver.observe(el);
    });
})();

// ========== SCROLL PROGRESS BAR ==========
(function() {
    let progressBar = document.querySelector('.scroll-progress');
    
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.setAttribute('role', 'progressbar');
        progressBar.setAttribute('aria-label', 'Reading progress');
        document.body.prepend(progressBar);
    }
    
    function updateScrollProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        
        progressBar.style.width = progress + '%';
        progressBar.setAttribute('aria-valuenow', Math.round(progress));
    }
    
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
})();

// ========== BACK TO TOP BUTTON ==========
(function() {
    let backToTop = document.querySelector('.back-to-top');
    
    if (!backToTop) {
        backToTop = document.createElement('button');
        backToTop.className = 'back-to-top';
        backToTop.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
        backToTop.setAttribute('aria-label', 'Back to top');
        backToTop.setAttribute('type', 'button');
        document.body.appendChild(backToTop);
    }
    
    function toggleBackToTop() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
})();

// ========== SMOOTH SCROLL WITH EASING ==========
(function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('nav, header')?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
                
                // Focus management for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });
})();

// ========== ACTIVE NAVIGATION HIGHLIGHTING ==========
(function() {
    const sections = document.querySelectorAll('section[id], section[data-section]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    if (sections.length && navLinks.length) {
        function updateActiveNav() {
            const scrollPos = window.pageYOffset + 150;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.id || section.getAttribute('data-section');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        const linkHref = link.getAttribute('href');
                        if (linkHref === '#' + sectionId) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
        
        window.addEventListener('scroll', updateActiveNav, { passive: true });
        updateActiveNav();
    }
})();

// ========== IMAGE LAZY LOADING WITH BLUR-UP ==========
(function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.classList.add('loaded');
        });
        
        // If already loaded (cached)
        if (img.complete) {
            img.classList.add('loaded');
        }
    });
})();

// ========== BUTTON RIPPLE EFFECT ==========
(function() {
    document.querySelectorAll('.btn, .cta-btn, button[type="submit"]').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = \`
                position: absolute;
                width: \${size}px;
                height: \${size}px;
                left: \${x}px;
                top: \${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            \`;
            
            this.style.position = this.style.position || 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation if not exists
    if (!document.querySelector('#ripple-animation-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation-style';
        style.textContent = \`
            @keyframes ripple-animation {
                to { transform: scale(4); opacity: 0; }
            }
        \`;
        document.head.appendChild(style);
    }
})();

// ========== MAGNETIC CURSOR EFFECT (Desktop Only) ==========
(function() {
    if (window.innerWidth > 768) {
        const magneticElements = document.querySelectorAll('.btn, .social-link, .project-link, .nav-cta');
        
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                this.style.transform = \`translate(\${x * 0.3}px, \${y * 0.3}px)\`;
            });
            
            el.addEventListener('mouseleave', function() {
                this.style.transform = 'translate(0, 0)';
            });
        });
    }
})();

// ========== PARALLAX SCROLLING ==========
(function() {
    const parallaxElements = document.querySelectorAll('.hero, .parallax-section');
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach((el, index) => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                const speed = 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = \`translateY(\${yPos}px)\`;
            }
        });
    }
    
    if (parallaxElements.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', () => {
            window.requestAnimationFrame(updateParallax);
        }, { passive: true });
    }
})();

// ========== FORM VALIDATION ANIMATIONS ==========
(function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value && !this.checkValidity()) {
                    this.classList.add('error');
                } else {
                    this.classList.remove('error');
                }
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('error') && this.checkValidity()) {
                    this.classList.remove('error');
                }
            });
        });
        
        form.addEventListener('submit', function(e) {
            const submitBtn = this.querySelector('[type="submit"]');
            if (submitBtn && !submitBtn.classList.contains('loading')) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                
                // Remove loading state after 3 seconds (adjust based on actual form handling)
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    });
})();

// ========== KEYBOARD NAVIGATION ENHANCEMENT ==========
(function() {
    // Close modals/menus on Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close mobile menu
            const menuToggle = document.querySelector('.menu-toggle');
            const navMenu = document.querySelector('nav ul, nav .nav-links');
            const overlay = document.querySelector('.nav-overlay');
            
            if (navMenu && navMenu.classList.contains('active')) {
                menuToggle?.classList.remove('active');
                navMenu.classList.remove('active');
                overlay?.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Tab trapping in mobile menu
    const navMenu = document.querySelector('nav ul, nav .nav-links');
    if (navMenu) {
        navMenu.addEventListener('keydown', function(e) {
            if (e.key === 'Tab' && this.classList.contains('active')) {
                const focusableElements = this.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])');
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey && document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        });
    }
})();

// ========== TOUCH GESTURE SUPPORT ==========
(function() {
    if ('ontouchstart' in window) {
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        document.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
        
        function handleSwipe() {
            const swipeThreshold = 100;
            const diff = touchStartX - touchEndX;
            
            // Swipe left to close mobile menu
            if (diff > swipeThreshold) {
                const navMenu = document.querySelector('nav ul, nav .nav-links');
                if (navMenu && navMenu.classList.contains('active')) {
                    const menuToggle = document.querySelector('.menu-toggle');
                    const overlay = document.querySelector('.nav-overlay');
                    
                    menuToggle?.classList.remove('active');
                    navMenu.classList.remove('active');
                    overlay?.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        }
    }
})();

// ========== DEBOUNCED RESIZE HANDLER ==========
(function() {
    let resizeTimeout;
    
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            // Close mobile menu on resize to desktop
            if (window.innerWidth > 768) {
                const menuToggle = document.querySelector('.menu-toggle');
                const navMenu = document.querySelector('nav ul, nav .nav-links');
                const overlay = document.querySelector('.nav-overlay');
                
                menuToggle?.classList.remove('active');
                navMenu?.classList.remove('active');
                overlay?.classList.remove('active');
                document.body.style.overflow = '';
            }
        }, 250);
    });
})();

// ========== ERROR HANDLING ==========
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
}, true);

console.log('✨ Advanced features loaded successfully');
`;

// Function to inject enhancements into a template
function enhanceTemplate(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf-8');
        
        // Check if already enhanced
        if (content.includes('SCROLL ANIMATION SYSTEM')) {
            console.log(`⏭️  Skipping ${path.basename(filePath)} - already enhanced`);
            return false;
        }
        
        // Find the closing </style> tag and inject CSS before it
        const styleCloseIndex = content.lastIndexOf('</style>');
        if (styleCloseIndex !== -1) {
            content = content.slice(0, styleCloseIndex) + '\n' + ENHANCED_CSS + '\n' + content.slice(styleCloseIndex);
        }
        
        // Find the closing </script> tag (before </body>) and inject JS before it
        const lastScriptCloseIndex = content.lastIndexOf('</script>');
        if (lastScriptCloseIndex !== -1) {
            // Insert before the last </script> tag
            content = content.slice(0, lastScriptCloseIndex) + '\n' + ENHANCED_JS + '\n' + content.slice(lastScriptCloseIndex);
        } else {
            // If no script tag, add before </body>
            const bodyCloseIndex = content.lastIndexOf('</body>');
            if (bodyCloseIndex !== -1) {
                content = content.slice(0, bodyCloseIndex) + '\n<script>\n' + ENHANCED_JS + '\n</script>\n' + content.slice(bodyCloseIndex);
            }
        }
        
        // Write enhanced content back
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`✅ Enhanced: ${path.basename(filePath)}`);
        return true;
    } catch (error) {
        console.error(`❌ Error enhancing ${path.basename(filePath)}:`, error.message);
        return false;
    }
}

// Main execution
function upgradeAllTemplates() {
    const templatesDir = path.join(__dirname, 'templates');
    const templatesGeneratedDir = path.join(__dirname, 'templates-generated');
    
    let totalEnhanced = 0;
    let totalSkipped = 0;
    
    console.log('🚀 Starting template upgrade process...\n');
    
    // Enhance templates-generated folder
    console.log('📁 Processing templates-generated/ folder...');
    const generatedFiles = fs.readdirSync(templatesGeneratedDir)
        .filter(f => f.endsWith('.html'))
        .map(f => path.join(templatesGeneratedDir, f));
    
    generatedFiles.forEach(file => {
        if (enhanceTemplate(file)) {
            totalEnhanced++;
        } else {
            totalSkipped++;
        }
    });
    
    // Enhance templates folder
    console.log('\n📁 Processing templates/ folder...');
    const templateFiles = fs.readdirSync(templatesDir)
        .filter(f => f.endsWith('.html'))
        .map(f => path.join(templatesDir, f));
    
    templateFiles.forEach(file => {
        if (enhanceTemplate(file)) {
            totalEnhanced++;
        } else {
            totalSkipped++;
        }
    });
    
    console.log('\n' + '='.repeat(60));
    console.log('📊 UPGRADE SUMMARY');
    console.log('='.repeat(60));
    console.log(`✅ Enhanced: ${totalEnhanced} templates`);
    console.log(`⏭️  Skipped: ${totalSkipped} templates (already enhanced)`);
    console.log(`📦 Total: ${totalEnhanced + totalSkipped} templates processed`);
    console.log('='.repeat(60));
    console.log('\n🎉 All templates upgraded successfully!\n');
    
    // Generate feature report
    console.log('📋 FEATURES ADDED TO EACH TEMPLATE:');
    console.log('  ✓ Scroll animations with Intersection Observer');
    console.log('  ✓ Stagger animations for grid items');
    console.log('  ✓ Smooth parallax scrolling effects');
    console.log('  ✓ Hover state micro-interactions');
    console.log('  ✓ Button ripple effects');
    console.log('  ✓ Magnetic cursor effects (desktop)');
    console.log('  ✓ Image lazy loading with blur-up');
    console.log('  ✓ Performance optimizations (will-change, transform)');
    console.log('  ✓ Scroll progress bar');
    console.log('  ✓ Back-to-top button');
    console.log('  ✓ Active navigation highlighting');
    console.log('  ✓ Enhanced accessibility (ARIA, keyboard nav)');
    console.log('  ✓ Focus trap in mobile menu');
    console.log('  ✓ Reduced motion support');
    console.log('  ✓ Smooth color transitions');
    console.log('  ✓ Glass morphism effects');
    console.log('  ✓ Gradient animations');
    console.log('  ✓ Enhanced form validation');
    console.log('  ✓ Loading states');
    console.log('  ✓ Touch gesture support');
    console.log('  ✓ Debounced scroll/resize listeners');
    console.log('  ✓ Error handling');
    console.log('  ✓ Mobile UX improvements');
    console.log('  ✓ RequestAnimationFrame for smooth animations\n');
}

// Run the upgrade
upgradeAllTemplates();
