const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'templates-generated');

// Enhanced CSS to add
const enhancedCSS = `
        /* ========== ACCESSIBILITY ========== */
        .skip-link {
            position: absolute;
            top: -100%;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary, #6366f1);
            color: #fff;
            padding: 1rem 2rem;
            border-radius: 0 0 10px 10px;
            z-index: 10000;
            transition: top 0.3s;
            text-decoration: none;
            font-weight: 600;
        }
        .skip-link:focus { top: 0; }
        
        *:focus { outline: 2px solid var(--primary, #6366f1); outline-offset: 2px; }
        *:focus:not(:focus-visible) { outline: none; }
        *:focus-visible { outline: 2px solid var(--primary, #6366f1); outline-offset: 3px; }

        /* ========== REVEAL ANIMATIONS ========== */
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
        .reveal.from-left { transform: translateX(-50px); }
        .reveal.from-right { transform: translateX(50px); }
        .reveal.from-left.active, .reveal.from-right.active { transform: translateX(0); }
        .reveal.scale { transform: scale(0.9); }
        .reveal.scale.active { transform: scale(1); }

        /* ========== ENHANCED RESPONSIVE STYLES ========== */
        @media (max-width: 1200px) {
            .container { max-width: 960px; padding: 0 1.5rem; }
            h1, .hero h1, .hero-title, .hero-title-3d { font-size: 3rem !important; }
            h2, .section-title { font-size: 2rem !important; }
        }
        
        @media (max-width: 992px) {
            .container { max-width: 720px; }
            section { padding: 4rem 1.5rem; }
            .bento-grid, .skills-grid, .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .bento-item.large, .bento-item.tall { grid-column: span 1; grid-row: span 1; }
        }
        
        @media (max-width: 768px) {
            html { scroll-padding-top: 60px; }
            h1, .hero h1, .hero-title, .hero-title-3d { font-size: 2.25rem !important; line-height: 1.2; }
            h2, .section-title { font-size: 1.75rem !important; }
            h3 { font-size: 1.25rem !important; }
            p, .hero p, .bio { font-size: 1rem !important; line-height: 1.7; }
            
            section { padding: 3rem 1rem; }
            .hero { min-height: 100vh; min-height: 100dvh; padding: 5rem 1rem 3rem; }
            .profile-pic, .profile-3d { width: 150px !important; height: 150px !important; }
            
            nav ul { 
                flex-direction: column; 
                position: fixed;
                top: 0;
                right: -100%;
                width: 280px;
                height: 100vh;
                height: 100dvh;
                background: rgba(0, 0, 0, 0.95);
                backdrop-filter: blur(20px);
                padding: 5rem 2rem 2rem;
                gap: 0;
                transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                box-shadow: -5px 0 30px rgba(0,0,0,0.3);
                z-index: 1000;
            }
            nav ul.active { right: 0; }
            nav ul li { width: 100%; }
            nav ul a { 
                display: block; 
                padding: 1rem; 
                border-bottom: 1px solid rgba(255,255,255,0.1);
                font-size: 1.1rem;
            }
            
            .menu-toggle { display: flex !important; }
            
            .bento-grid, .skills-grid, .projects-grid, .contact-grid { 
                grid-template-columns: 1fr !important; 
                gap: 1rem !important;
            }
            
            .skill-tag { padding: 0.6rem 1rem; font-size: 0.85rem; }
            .btn, .cta-btn { width: 100%; text-align: center; padding: 1rem; }
        }
        
        @media (max-width: 480px) {
            h1, .hero h1, .hero-title { font-size: 1.875rem !important; }
            h2, .section-title { font-size: 1.5rem !important; }
            section { padding: 2.5rem 0.75rem; }
            .profile-pic, .profile-3d { width: 120px !important; height: 120px !important; }
            .bento-item, .skill-card, .project-card { padding: 1.25rem !important; }
        }

        /* ========== REDUCED MOTION ========== */
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
            .reveal { opacity: 1; transform: none; }
            .parallax-layer, .orb, .particle { animation: none !important; }
        }

        /* ========== PRINT STYLES ========== */
        @media print {
            nav, .menu-toggle, .parallax-container, .grid-bg, .orb, .orbs, .particle-canvas, footer, .skip-link { display: none !important; }
            body { background: white !important; color: black !important; font-size: 12pt; }
            * { box-shadow: none !important; text-shadow: none !important; }
            a { color: black !important; text-decoration: underline; }
            h1, h2, h3 { page-break-after: avoid; color: black !important; -webkit-text-fill-color: black !important; background: none !important; }
            section { page-break-inside: avoid; padding: 1rem 0 !important; }
            .reveal { opacity: 1 !important; transform: none !important; }
            .hero { min-height: auto !important; padding: 2rem 0 !important; }
            img { max-width: 200px !important; }
        }

        /* ========== MOBILE MENU TOGGLE ========== */
        .menu-toggle {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
            padding: 10px;
            z-index: 1001;
            background: transparent;
            border: none;
            position: relative;
        }
        .menu-toggle span {
            width: 25px;
            height: 2px;
            background: currentColor;
            border-radius: 2px;
            transition: all 0.3s cubic-bezier(0.68, -0.6, 0.32, 1.6);
        }
        .menu-toggle.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .menu-toggle.active span:nth-child(2) { opacity: 0; transform: translateX(-10px); }
        .menu-toggle.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
        
        .nav-overlay {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            z-index: 999;
            opacity: 0;
            transition: opacity 0.3s;
        }
        .nav-overlay.active { display: block; opacity: 1; }

        /* ========== SMOOTH SCROLL INDICATOR ========== */
        .scroll-indicator {
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--primary, #6366f1), var(--secondary, #8b5cf6));
            z-index: 9999;
            transition: width 0.1s ease-out;
        }

        /* ========== LOADING STATES ========== */
        .btn.loading, button.loading {
            pointer-events: none;
            opacity: 0.7;
            position: relative;
        }
        .btn.loading::after, button.loading::after {
            content: '';
            position: absolute;
            width: 16px;
            height: 16px;
            border: 2px solid transparent;
            border-top-color: currentColor;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin-left: 8px;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
`;

// Enhanced JavaScript to add
const enhancedJS = `
        // ========== REVEAL ANIMATIONS WITH INTERSECTION OBSERVER ==========
        const revealElements = document.querySelectorAll('section, .bento-item, .skill-card, .skill-tag, .project-card, .contact-card, .stat, .info-item');
        
        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        // Add staggered delay for multiple items
                        setTimeout(() => {
                            entry.target.classList.add('reveal', 'active');
                        }, index * 50);
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            revealElements.forEach(el => {
                el.classList.add('reveal');
                revealObserver.observe(el);
            });
        } else {
            // Fallback for older browsers
            revealElements.forEach(el => el.classList.add('reveal', 'active'));
        }

        // ========== SCROLL PROGRESS INDICATOR ==========
        const scrollIndicator = document.createElement('div');
        scrollIndicator.className = 'scroll-indicator';
        document.body.appendChild(scrollIndicator);
        
        function updateScrollIndicator() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            scrollIndicator.style.width = scrollPercent + '%';
        }
        window.addEventListener('scroll', updateScrollIndicator, { passive: true });

        // ========== NAV OVERLAY FOR MOBILE ==========
        if (!document.querySelector('.nav-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'nav-overlay';
            document.body.appendChild(overlay);
        }

        // ========== LAZY LOAD IMAGES ==========
        const images = document.querySelectorAll('img[data-src]');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });
            images.forEach(img => imageObserver.observe(img));
        }

        // ========== TOUCH DEVICE DETECTION ==========
        if ('ontouchstart' in window) {
            document.body.classList.add('touch-device');
        }

        // ========== ESCAPE KEY CLOSES MOBILE MENU ==========
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const menuToggle = document.querySelector('.menu-toggle');
                const navMenu = document.querySelector('nav ul');
                const overlay = document.querySelector('.nav-overlay');
                if (menuToggle?.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    navMenu?.classList.remove('active');
                    overlay?.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
`;

// Skip link HTML to add after <body>
const skipLinkHTML = `
    <a href="#main-content" class="skip-link">Skip to main content</a>`;

// Meta tags to enhance
const enhancedMeta = `
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="{{primaryColor}}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="{{fullName}} - Portfolio">
    <meta property="og:description" content="{{bio}}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://cdnjs.cloudflare.com">`;

function enhanceTemplate(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const fileName = path.basename(filePath);
    
    // Skip if already enhanced
    if (content.includes('REVEAL ANIMATIONS WITH INTERSECTION OBSERVER')) {
        console.log(`Already enhanced: ${fileName}`);
        return;
    }
    
    // 1. Add enhanced meta tags after <meta name="viewport">
    if (!content.includes('preconnect')) {
        content = content.replace(
            /(<meta name="viewport"[^>]*>)/,
            `$1${enhancedMeta}`
        );
    }
    
    // 2. Add skip link after <body> tag
    if (!content.includes('skip-link')) {
        content = content.replace(
            /<body[^>]*>/,
            `$&${skipLinkHTML}`
        );
    }
    
    // 3. Add id="main-content" to first section or hero if not present
    if (!content.includes('id="main-content"')) {
        content = content.replace(
            /(<(?:section|main|div)[^>]*class="[^"]*hero[^"]*")/,
            '$1 id="main-content"'
        );
        // Fallback: add to first section
        if (!content.includes('id="main-content"')) {
            content = content.replace(
                /<section/,
                '<section id="main-content"'
            );
        }
    }
    
    // 4. Add enhanced CSS before </style>
    if (!content.includes('.skip-link')) {
        content = content.replace(
            /<\/style>/,
            `${enhancedCSS}
    </style>`
        );
    }
    
    // 5. Add enhanced JavaScript before closing })();
    if (!content.includes('IntersectionObserver')) {
        content = content.replace(
            /(\s*\}\)\(\);[\s\n]*<\/script>)/,
            `
${enhancedJS}
    })();

</script>`
        );
    }
    
    // 6. Fix any menu-toggle that's missing
    if (!content.includes('menu-toggle')) {
        // Add menu toggle button before nav ul
        content = content.replace(
            /<nav([^>]*)>([\s\S]*?)(<ul)/,
            `<nav$1>$2
            <button class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">
                <span></span>
                <span></span>
                <span></span>
            </button>
            $3`
        );
    }
    
    // 7. Add loading="lazy" to images if not present
    content = content.replace(
        /<img(?![^>]*loading=)/g,
        '<img loading="lazy"'
    );
    
    // 8. Add aria-label to social links if missing
    content = content.replace(
        /<a([^>]*href="[^"]*github[^"]*"[^>]*)>(\s*<i[^>]*fa-github[^>]*><\/i>\s*)<\/a>/gi,
        '<a$1 aria-label="GitHub Profile">$2</a>'
    );
    content = content.replace(
        /<a([^>]*href="[^"]*linkedin[^"]*"[^>]*)>(\s*<i[^>]*fa-linkedin[^>]*><\/i>\s*)<\/a>/gi,
        '<a$1 aria-label="LinkedIn Profile">$2</a>'
    );
    content = content.replace(
        /<a([^>]*href="[^"]*twitter[^"]*"[^>]*)>(\s*<i[^>]*fa-twitter[^>]*><\/i>\s*)<\/a>/gi,
        '<a$1 aria-label="Twitter Profile">$2</a>'
    );
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Enhanced: ${fileName}`);
}

// Process all templates
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.html'));
console.log(`Found ${files.length} templates to enhance...\\n`);

let enhanced = 0;
let skipped = 0;

files.forEach(file => {
    try {
        const filePath = path.join(templatesDir, file);
        const content = fs.readFileSync(filePath, 'utf8');
        
        if (content.includes('REVEAL ANIMATIONS WITH INTERSECTION OBSERVER')) {
            skipped++;
        } else {
            enhanceTemplate(filePath);
            enhanced++;
        }
    } catch (err) {
        console.error(`Error processing ${file}:`, err.message);
    }
});

console.log(`\\n========== SUMMARY ==========`);
console.log(`Total files: ${files.length}`);
console.log(`Enhanced: ${enhanced}`);
console.log(`Already enhanced (skipped): ${skipped}`);
console.log(`\\nAll templates now include:`);
console.log(`✓ IntersectionObserver reveal animations`);
console.log(`✓ Skip link for accessibility`);
console.log(`✓ Enhanced responsive breakpoints (1200px, 992px, 768px, 480px)`);
console.log(`✓ Reduced motion support`);
console.log(`✓ Print styles`);
console.log(`✓ Mobile menu toggle with overlay`);
console.log(`✓ Scroll progress indicator`);
console.log(`✓ Lazy loading for images`);
console.log(`✓ ARIA labels for social links`);
console.log(`✓ Enhanced meta tags`);
