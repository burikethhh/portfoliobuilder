/**
 * Comprehensive Template Enhancement Script
 * Enhances each template with advanced functionality and design
 */

const fs = require('fs');
const path = require('path');

const TEMPLATES_DIR = path.join(__dirname, 'templates');
const GENERATED_DIR = path.join(__dirname, 'templates-generated');

// ============================================================
// ENHANCED CSS ADDITIONS
// ============================================================

const advancedAnimationsCSS = `
    /* ========== ADVANCED ANIMATIONS ========== */
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(40px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInDown {
        from { opacity: 0; transform: translateY(-40px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInLeft {
        from { opacity: 0; transform: translateX(-40px); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeInRight {
        from { opacity: 0; transform: translateX(40px); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
    }
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    @keyframes shimmer {
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
    }
    @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    @keyframes typewriter {
        from { width: 0; }
        to { width: 100%; }
    }
    @keyframes blink {
        0%, 50% { border-color: transparent; }
        51%, 100% { border-color: var(--primary); }
    }
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-15px); }
        60% { transform: translateY(-7px); }
    }
    @keyframes rotateIn {
        from { opacity: 0; transform: rotate(-200deg); }
        to { opacity: 1; transform: rotate(0); }
    }
    @keyframes slideInFromBottom {
        from { opacity: 0; transform: translateY(100px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    /* Scroll Reveal Classes */
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    .reveal-left {
        opacity: 0;
        transform: translateX(-50px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal-left.revealed {
        opacity: 1;
        transform: translateX(0);
    }
    .reveal-right {
        opacity: 0;
        transform: translateX(50px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal-right.revealed {
        opacity: 1;
        transform: translateX(0);
    }
    .reveal-scale {
        opacity: 0;
        transform: scale(0.8);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal-scale.revealed {
        opacity: 1;
        transform: scale(1);
    }
    
    /* Stagger Animation Delays */
    .stagger-1 { transition-delay: 0.1s; }
    .stagger-2 { transition-delay: 0.2s; }
    .stagger-3 { transition-delay: 0.3s; }
    .stagger-4 { transition-delay: 0.4s; }
    .stagger-5 { transition-delay: 0.5s; }
    .stagger-6 { transition-delay: 0.6s; }
`;

const advancedEffectsCSS = `
    /* ========== ADVANCED VISUAL EFFECTS ========== */
    
    /* Gradient Text */
    .gradient-text {
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    /* Animated Gradient Background */
    .gradient-bg-animated {
        background: linear-gradient(-45deg, var(--primary), var(--secondary), #667eea, #764ba2);
        background-size: 400% 400%;
        animation: gradientShift 15s ease infinite;
    }
    
    /* Glassmorphism Card */
    .glass-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 16px;
    }
    
    /* Glow Effect */
    .glow {
        box-shadow: 0 0 20px rgba(var(--primary-rgb, 99, 102, 241), 0.4);
    }
    .glow-text {
        text-shadow: 0 0 20px rgba(var(--primary-rgb, 99, 102, 241), 0.5);
    }
    
    /* 3D Card Hover */
    .card-3d {
        transition: transform 0.5s ease, box-shadow 0.5s ease;
        transform-style: preserve-3d;
    }
    .card-3d:hover {
        transform: perspective(1000px) rotateX(5deg) rotateY(-5deg) translateZ(20px);
        box-shadow: 20px 20px 60px rgba(0, 0, 0, 0.2);
    }
    
    /* Magnetic Button Effect (CSS part) */
    .magnetic-btn {
        position: relative;
        transition: transform 0.3s ease;
    }
    .magnetic-btn::before {
        content: '';
        position: absolute;
        inset: -10px;
        border-radius: inherit;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    /* Image Hover Effects */
    .img-hover-zoom {
        overflow: hidden;
    }
    .img-hover-zoom img {
        transition: transform 0.5s ease;
    }
    .img-hover-zoom:hover img {
        transform: scale(1.1);
    }
    
    .img-hover-shine {
        position: relative;
        overflow: hidden;
    }
    .img-hover-shine::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 50%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
        transition: left 0.5s ease;
    }
    .img-hover-shine:hover::after {
        left: 100%;
    }
    
    /* Skill Bar Animation */
    .skill-bar-animated {
        position: relative;
        height: 8px;
        background: rgba(128, 128, 128, 0.2);
        border-radius: 4px;
        overflow: hidden;
    }
    .skill-bar-animated .progress {
        height: 100%;
        background: linear-gradient(90deg, var(--primary), var(--secondary));
        border-radius: 4px;
        width: 0;
        transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .skill-bar-animated.animated .progress {
        width: var(--skill-level, 0%);
    }
    
    /* Counter Animation */
    .counter {
        font-variant-numeric: tabular-nums;
    }
    
    /* Typing Effect Container */
    .typing-text {
        display: inline-block;
        overflow: hidden;
        white-space: nowrap;
        border-right: 3px solid var(--primary);
        animation: blink 0.7s step-end infinite;
    }
    
    /* Project Card Overlay */
    .project-card-overlay {
        position: relative;
        overflow: hidden;
    }
    .project-card-overlay .overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%);
        opacity: 0;
        transition: opacity 0.4s ease;
        display: flex;
        align-items: flex-end;
        padding: 1.5rem;
    }
    .project-card-overlay:hover .overlay {
        opacity: 1;
    }
    
    /* Tooltip */
    .tooltip {
        position: relative;
    }
    .tooltip::after {
        content: attr(data-tooltip);
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%) translateY(10px);
        background: #333;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-size: 0.875rem;
        white-space: nowrap;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 100;
    }
    .tooltip:hover::after {
        opacity: 1;
        visibility: visible;
        transform: translateX(-50%) translateY(-5px);
    }
    
    /* Back to Top Button */
    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }
    .back-to-top.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    .back-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    }
    
    /* Loading Skeleton */
    .skeleton {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: shimmer 1.5s infinite;
        border-radius: 4px;
    }
    
    /* Notification Badge */
    .badge {
        display: inline-flex;
        align-items: center;
        padding: 0.25rem 0.75rem;
        background: var(--primary);
        color: white;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 600;
    }
    
    /* Parallax Section */
    .parallax-section {
        position: relative;
        overflow: hidden;
    }
    .parallax-bg {
        position: absolute;
        top: -20%;
        left: 0;
        width: 100%;
        height: 140%;
        background-attachment: fixed;
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
    }
`;

// ============================================================
// ENHANCED JAVASCRIPT
// ============================================================

const advancedJS = `
    // ========== ADVANCED INTERACTIVE FEATURES ==========
    (function() {
        'use strict';

        // ===== SCROLL REVEAL ANIMATION =====
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, section, .skill-card, .project-card, .timeline-item, .bento-item');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Animate skill bars inside
                    const skillBars = entry.target.querySelectorAll('.skill-bar-animated');
                    skillBars.forEach(bar => bar.classList.add('animated'));
                    
                    // Animate counters
                    const counters = entry.target.querySelectorAll('.counter[data-target]');
                    counters.forEach(counter => animateCounter(counter));
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        revealElements.forEach(el => {
            if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && 
                !el.classList.contains('reveal-right') && !el.classList.contains('reveal-scale')) {
                el.classList.add('reveal');
            }
            revealObserver.observe(el);
        });

        // ===== COUNTER ANIMATION =====
        function animateCounter(counter) {
            const target = parseInt(counter.dataset.target) || 0;
            const duration = parseInt(counter.dataset.duration) || 2000;
            const start = 0;
            const startTime = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
                const current = Math.floor(start + (target - start) * easeProgress);
                
                counter.textContent = current.toLocaleString() + (counter.dataset.suffix || '');
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            
            requestAnimationFrame(updateCounter);
        }

        // ===== TYPING EFFECT =====
        const typingElements = document.querySelectorAll('.typing-effect');
        typingElements.forEach(el => {
            const texts = el.dataset.texts ? el.dataset.texts.split('|') : [el.textContent];
            let textIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typeSpeed = 100;
            
            function type() {
                const currentText = texts[textIndex];
                
                if (isDeleting) {
                    el.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                    typeSpeed = 50;
                } else {
                    el.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                    typeSpeed = 100;
                }
                
                if (!isDeleting && charIndex === currentText.length) {
                    isDeleting = true;
                    typeSpeed = 2000; // Pause at end
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    typeSpeed = 500; // Pause before new word
                }
                
                setTimeout(type, typeSpeed);
            }
            
            el.textContent = '';
            el.classList.add('typing-text');
            type();
        });

        // ===== MAGNETIC BUTTON EFFECT =====
        const magneticBtns = document.querySelectorAll('.magnetic-btn, .btn, .cta-btn');
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                this.style.transform = \`translate(\${x * 0.2}px, \${y * 0.2}px)\`;
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translate(0, 0)';
            });
        });

        // ===== 3D CARD TILT EFFECT =====
        const tiltCards = document.querySelectorAll('.card-3d, .project-card, .skill-card');
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                this.style.transform = \`perspective(1000px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) scale(1.02)\`;
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });

        // ===== PARALLAX SCROLL EFFECT =====
        const parallaxElements = document.querySelectorAll('.parallax, .hero-image, .profile-pic');
        
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            
            parallaxElements.forEach(el => {
                const speed = el.dataset.speed || 0.5;
                el.style.transform = \`translateY(\${scrollY * speed}px)\`;
            });
        }, { passive: true });

        // ===== BACK TO TOP BUTTON =====
        let backToTop = document.querySelector('.back-to-top');
        if (!backToTop) {
            backToTop = document.createElement('button');
            backToTop.className = 'back-to-top';
            backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
            backToTop.setAttribute('aria-label', 'Back to top');
            document.body.appendChild(backToTop);
        }
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, { passive: true });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // ===== SMOOTH ANCHOR SCROLL WITH OFFSET =====
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '#!') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const navHeight = document.querySelector('nav')?.offsetHeight || 70;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // ===== LAZY LOADING IMAGES =====
        const lazyImages = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imageObserver.observe(img));

        // ===== PROJECT FILTER =====
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectItems = document.querySelectorAll('.project-card, .portfolio-item');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.dataset.filter;
                
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                projectItems.forEach(item => {
                    const category = item.dataset.category;
                    if (filter === 'all' || category === filter) {
                        item.style.display = '';
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });

        // ===== IMAGE LIGHTBOX =====
        const lightboxImages = document.querySelectorAll('.lightbox-trigger, .project-image img');
        
        lightboxImages.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', function() {
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.innerHTML = \`
                    <div class="lightbox-content">
                        <button class="lightbox-close">&times;</button>
                        <img src="\${this.src}" alt="\${this.alt}">
                    </div>
                \`;
                lightbox.style.cssText = \`
                    position: fixed; inset: 0; background: rgba(0,0,0,0.9);
                    display: flex; align-items: center; justify-content: center;
                    z-index: 10000; opacity: 0; transition: opacity 0.3s;
                \`;
                lightbox.querySelector('.lightbox-content').style.cssText = \`
                    max-width: 90%; max-height: 90%; position: relative;
                \`;
                lightbox.querySelector('img').style.cssText = \`
                    max-width: 100%; max-height: 90vh; object-fit: contain;
                    border-radius: 8px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                \`;
                lightbox.querySelector('.lightbox-close').style.cssText = \`
                    position: absolute; top: -40px; right: 0; background: none;
                    border: none; color: white; font-size: 2rem; cursor: pointer;
                \`;
                
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                setTimeout(() => lightbox.style.opacity = '1', 10);
                
                lightbox.addEventListener('click', function(e) {
                    if (e.target === lightbox || e.target.className === 'lightbox-close') {
                        lightbox.style.opacity = '0';
                        setTimeout(() => {
                            lightbox.remove();
                            document.body.style.overflow = '';
                        }, 300);
                    }
                });
            });
        });

        // ===== CURSOR FOLLOWER (Optional) =====
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        cursor.style.cssText = \`
            position: fixed; width: 20px; height: 20px;
            background: var(--primary, #6366f1); border-radius: 50%;
            pointer-events: none; z-index: 9999; mix-blend-mode: difference;
            transform: translate(-50%, -50%); transition: transform 0.1s ease;
            opacity: 0;
        \`;
        
        if (window.matchMedia('(pointer: fine)').matches) {
            document.body.appendChild(cursor);
            
            document.addEventListener('mousemove', e => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
                cursor.style.opacity = '1';
            });
            
            document.querySelectorAll('a, button, .btn, .cta-btn').forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
                });
                el.addEventListener('mouseleave', () => {
                    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                });
            });
        }

        // ===== SKILL PERCENTAGE DISPLAY =====
        document.querySelectorAll('.skill-progress, .progress').forEach(bar => {
            const level = bar.style.width || bar.dataset.level;
            if (level) {
                bar.style.setProperty('--skill-level', level);
            }
        });

        // ===== CONTACT FORM ENHANCEMENTS =====
        const form = document.querySelector('form, #contactForm');
        if (form) {
            const inputs = form.querySelectorAll('input, textarea');
            
            inputs.forEach(input => {
                // Floating label effect
                input.addEventListener('focus', function() {
                    this.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', function() {
                    if (!this.value) {
                        this.parentElement.classList.remove('focused');
                    }
                });
                
                // Real-time validation
                input.addEventListener('input', function() {
                    if (this.validity.valid) {
                        this.classList.remove('invalid');
                        this.classList.add('valid');
                    } else {
                        this.classList.remove('valid');
                        this.classList.add('invalid');
                    }
                });
            });
        }

        // ===== THEME COLOR META UPDATE =====
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
        if (primaryColor) {
            let themeColorMeta = document.querySelector('meta[name="theme-color"]');
            if (!themeColorMeta) {
                themeColorMeta = document.createElement('meta');
                themeColorMeta.name = 'theme-color';
                document.head.appendChild(themeColorMeta);
            }
            themeColorMeta.content = primaryColor;
        }

        console.log('✨ Advanced features loaded!');
    })();
`;

// ============================================================
// TEMPLATE ENHANCEMENT FUNCTION
// ============================================================

function enhanceTemplate(filePath, content) {
    let enhanced = content;
    
    // 1. Add advanced animations CSS if not present
    if (!content.includes('@keyframes fadeInUp')) {
        enhanced = enhanced.replace(
            /<\/style>/,
            `\n${advancedAnimationsCSS}\n</style>`
        );
    }
    
    // 2. Add advanced effects CSS if not present
    if (!content.includes('.gradient-text')) {
        enhanced = enhanced.replace(
            /<\/style>/,
            `\n${advancedEffectsCSS}\n</style>`
        );
    }
    
    // 3. Add advanced JS if not present
    if (!content.includes('ADVANCED INTERACTIVE FEATURES')) {
        if (enhanced.includes('</script>')) {
            // Add before the last closing script tag
            enhanced = enhanced.replace(
                /<\/script>[\s\n]*<\/body>/i,
                `\n${advancedJS}\n</script>\n</body>`
            );
        } else {
            // Add new script tag
            enhanced = enhanced.replace(
                /<\/body>/i,
                `<script>\n${advancedJS}\n</script>\n</body>`
            );
        }
    }
    
    // 4. Add reveal classes to sections
    enhanced = enhanced.replace(
        /<section([^>]*)id="about"/gi,
        '<section$1id="about" class="reveal"'
    );
    enhanced = enhanced.replace(
        /<section([^>]*)id="skills"/gi,
        '<section$1id="skills" class="reveal"'
    );
    enhanced = enhanced.replace(
        /<section([^>]*)id="projects"/gi,
        '<section$1id="projects" class="reveal"'
    );
    enhanced = enhanced.replace(
        /<section([^>]*)id="experience"/gi,
        '<section$1id="experience" class="reveal"'
    );
    enhanced = enhanced.replace(
        /<section([^>]*)id="contact"/gi,
        '<section$1id="contact" class="reveal"'
    );
    
    // 5. Add card-3d class to project cards and skill cards
    enhanced = enhanced.replace(
        /class="project-card([^"]*)"/gi,
        'class="project-card$1 card-3d img-hover-zoom"'
    );
    enhanced = enhanced.replace(
        /class="skill-card([^"]*)"/gi,
        'class="skill-card$1 card-3d"'
    );
    
    // 6. Add gradient-text to section titles
    if (!content.includes('gradient-text')) {
        enhanced = enhanced.replace(
            /class="section-title([^"]*)"/gi,
            'class="section-title$1 gradient-text"'
        );
    }
    
    // 7. Add img-hover-shine to profile pics
    enhanced = enhanced.replace(
        /class="([^"]*profile-pic[^"]*)"/gi,
        (match, classes) => {
            if (!classes.includes('img-hover-shine')) {
                return `class="${classes} img-hover-shine"`;
            }
            return match;
        }
    );
    
    return enhanced;
}

// ============================================================
// MAIN PROCESSING FUNCTION
// ============================================================

function processAllTemplates() {
    console.log('🚀 Starting comprehensive template enhancement...\n');
    
    let stats = { base: 0, generated: 0 };
    
    // Process base templates
    console.log('📂 Enhancing base templates...');
    const baseFiles = fs.readdirSync(TEMPLATES_DIR).filter(f => f.endsWith('.html'));
    
    baseFiles.forEach((file, index) => {
        const filePath = path.join(TEMPLATES_DIR, file);
        const content = fs.readFileSync(filePath, 'utf8');
        const enhanced = enhanceTemplate(filePath, content);
        
        if (enhanced !== content) {
            fs.writeFileSync(filePath, enhanced);
            stats.base++;
        }
        console.log(`   [${index + 1}/${baseFiles.length}] ${file}`);
    });
    
    // Process generated templates
    console.log('\n📂 Enhancing generated templates...');
    const genFiles = fs.readdirSync(GENERATED_DIR).filter(f => f.endsWith('.html'));
    
    let progress = 0;
    genFiles.forEach(file => {
        const filePath = path.join(GENERATED_DIR, file);
        const content = fs.readFileSync(filePath, 'utf8');
        const enhanced = enhanceTemplate(filePath, content);
        
        if (enhanced !== content) {
            fs.writeFileSync(filePath, enhanced);
            stats.generated++;
        }
        
        progress++;
        if (progress % 50 === 0) {
            console.log(`   📊 Progress: ${progress}/${genFiles.length}`);
        }
    });
    
    console.log(`   ✅ Completed ${genFiles.length} generated templates`);
    
    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('✨ COMPREHENSIVE ENHANCEMENT COMPLETE');
    console.log('='.repeat(60));
    console.log(`Base templates enhanced: ${stats.base}/${baseFiles.length}`);
    console.log(`Generated templates enhanced: ${stats.generated}/${genFiles.length}`);
    console.log('\n📋 New Features Added:');
    console.log('   • Scroll reveal animations (fade, slide, scale)');
    console.log('   • Stagger animation delays');
    console.log('   • Counter animations');
    console.log('   • Typing text effect');
    console.log('   • Magnetic button effect');
    console.log('   • 3D card tilt effect');
    console.log('   • Parallax scroll effect');
    console.log('   • Back to top button');
    console.log('   • Image lightbox');
    console.log('   • Project filter system');
    console.log('   • Lazy loading images');
    console.log('   • Custom cursor (desktop)');
    console.log('   • Gradient text effect');
    console.log('   • Glassmorphism cards');
    console.log('   • Image hover effects (zoom, shine)');
    console.log('   • Skill bar animations');
    console.log('   • Form input enhancements');
    console.log('='.repeat(60) + '\n');
}

// Run
processAllTemplates();
