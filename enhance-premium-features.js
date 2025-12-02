const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'templates-generated');

// Premium CSS enhancements
const premiumCSS = `
    /* ========== PREMIUM DESIGN ENHANCEMENTS ========== */
    
    /* Scroll Progress Bar */
    .scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary, #6366f1), var(--secondary, #8b5cf6));
        z-index: 10000;
        transition: width 0.1s ease-out;
    }

    /* Card Hover Effects */
    .skill-card, .project-card, .bento-item, .timeline-content, .experience-card {
        position: relative;
        overflow: hidden;
    }
    
    .skill-card::before, .project-card::before, .bento-item::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        transition: left 0.5s ease;
    }
    
    .skill-card:hover::before, .project-card:hover::before, .bento-item:hover::before {
        left: 100%;
    }

    /* Gradient Text for Headings */
    .gradient-text {
        background: linear-gradient(135deg, var(--primary, #6366f1), var(--secondary, #8b5cf6));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    /* Stagger Animation for Cards */
    .stagger-item {
        opacity: 0;
        transform: translateY(30px);
    }
    .stagger-item.visible {
        animation: staggerIn 0.6s ease forwards;
    }
    @keyframes staggerIn {
        to { opacity: 1; transform: translateY(0); }
    }

    /* Pulse Animation for CTA */
    .pulse {
        animation: pulse 2s infinite;
    }
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }

    /* Glow Effect on Hover */
    .glow-hover:hover {
        box-shadow: 0 0 30px rgba(var(--primary-rgb, 99, 102, 241), 0.3);
    }

    /* Text Typing Effect */
    .typing-effect {
        overflow: hidden;
        white-space: nowrap;
        border-right: 2px solid var(--primary, #6366f1);
        animation: typing 3s steps(30) 1s forwards, blink 0.7s step-end infinite;
    }
    @keyframes typing {
        from { width: 0; }
        to { width: 100%; }
    }
    @keyframes blink {
        50% { border-color: transparent; }
    }

    /* Parallax Background Layers */
    .parallax-bg {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    }
    .parallax-layer {
        position: absolute;
        width: 100%;
        height: 120%;
        will-change: transform;
    }

    /* Floating Elements */
    .float {
        animation: float 6s ease-in-out infinite;
    }
    .float-delay-1 { animation-delay: -2s; }
    .float-delay-2 { animation-delay: -4s; }

    /* Magnetic Button Effect */
    .magnetic-btn {
        transition: transform 0.3s ease;
    }

    /* 3D Card Tilt */
    .tilt-card {
        transform-style: preserve-3d;
        perspective: 1000px;
        transition: transform 0.3s ease;
    }
    .tilt-card:hover {
        transform: rotateY(-5deg) rotateX(5deg);
    }
    .tilt-card-inner {
        transform: translateZ(30px);
    }

    /* Smooth Image Zoom on Hover */
    .zoom-on-hover {
        overflow: hidden;
    }
    .zoom-on-hover img {
        transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .zoom-on-hover:hover img {
        transform: scale(1.1);
    }

    /* Tag/Badge Styles */
    .tag, .badge, .skill-tag {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.35rem 0.75rem;
        font-size: 0.8rem;
        font-weight: 500;
        border-radius: 9999px;
        transition: all 0.2s ease;
    }
    .tag:hover, .badge:hover, .skill-tag:hover {
        transform: translateY(-2px);
    }

    /* Section Dividers */
    .section-divider {
        width: 60px;
        height: 4px;
        background: linear-gradient(90deg, var(--primary), var(--secondary));
        margin: 1rem auto 2rem;
        border-radius: 2px;
    }

    /* Glassmorphism Cards */
    .glass-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 16px;
    }

    /* Dark Mode Support */
    @media (prefers-color-scheme: dark) {
        .glass-card {
            background: rgba(0, 0, 0, 0.3);
            border-color: rgba(255, 255, 255, 0.1);
        }
    }

    /* Touch Device Optimizations */
    @media (hover: none) {
        .skill-card:hover, .project-card:hover, .btn:hover {
            transform: none;
        }
        .tilt-card:hover {
            transform: none;
        }
    }

    /* High Contrast Mode */
    @media (prefers-contrast: high) {
        .btn, .tag, .badge {
            border: 2px solid currentColor;
        }
    }

    /* Container Query Support */
    @supports (container-type: inline-size) {
        .responsive-container {
            container-type: inline-size;
        }
        @container (max-width: 400px) {
            .responsive-container .card-title {
                font-size: 1rem;
            }
        }
    }
`;

// Premium JavaScript enhancements
const premiumJS = `
    // ========== PREMIUM FUNCTIONALITY ==========
    
    // Scroll Progress Indicator
    (function() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = progress + '%';
        }, { passive: true });
    })();
    
    // Stagger Animation Observer
    (function() {
        const staggerItems = document.querySelectorAll('.skill-card, .project-card, .bento-item, .timeline-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('stagger-item');
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        staggerItems.forEach(item => observer.observe(item));
    })();
    
    // Skill Bar Animation
    (function() {
        const skillBars = document.querySelectorAll('.skill-progress, .progress-bar');
        
        const animateSkill = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.getAttribute('data-width') || bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                        bar.style.width = width;
                    }, 100);
                }
            });
        };
        
        const observer = new IntersectionObserver(animateSkill, { threshold: 0.5 });
        skillBars.forEach(bar => {
            bar.setAttribute('data-width', bar.style.width);
            observer.observe(bar);
        });
    })();
    
    // Magnetic Button Effect
    (function() {
        document.querySelectorAll('.btn-primary, .cta-btn, .social-link').forEach(btn => {
            btn.classList.add('magnetic-btn');
            
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = \`translate(\${x * 0.3}px, \${y * 0.3}px)\`;
            });
            
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    })();
    
    // 3D Card Tilt Effect
    (function() {
        document.querySelectorAll('.project-card, .skill-card').forEach(card => {
            card.classList.add('tilt-card');
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                
                const rotateX = (y - 0.5) * 10;
                const rotateY = (x - 0.5) * -10;
                
                card.style.transform = \`perspective(1000px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg)\`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            });
        });
    })();
    
    // Counter Animation for Stats
    (function() {
        document.querySelectorAll('[data-count]').forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const animate = () => {
                            current += step;
                            if (current < target) {
                                counter.textContent = Math.floor(current);
                                requestAnimationFrame(animate);
                            } else {
                                counter.textContent = target;
                            }
                        };
                        animate();
                        observer.unobserve(counter);
                    }
                });
            });
            
            observer.observe(counter);
        });
    })();
    
    // Lazy Load Images with Blur Effect
    (function() {
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.style.filter = 'blur(5px)';
            img.style.transition = 'filter 0.5s ease';
            
            img.addEventListener('load', () => {
                img.style.filter = 'blur(0)';
            });
        });
    })();
    
    // Add hover class to project cards images
    (function() {
        document.querySelectorAll('.project-card, .portfolio-item').forEach(card => {
            card.classList.add('zoom-on-hover');
        });
    })();
`;

// Read all HTML files
const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.html'));

console.log(`Found ${files.length} templates to enhance with premium features...\n`);

let enhanced = 0;
let skipped = 0;

files.forEach(file => {
    const filePath = path.join(templatesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if already enhanced with premium features
    if (content.includes('PREMIUM DESIGN ENHANCEMENTS')) {
        console.log(`Skipped (already enhanced): ${file}`);
        skipped++;
        return;
    }
    
    // Add premium CSS before closing </style>
    content = content.replace(
        /<\/style>\s*<\/head>/,
        `${premiumCSS}\n    </style>\n</head>`
    );
    
    // Add premium JavaScript before closing </body>
    content = content.replace(
        /<\/body>\s*<\/html>/,
        `\n    <script>\n    ${premiumJS}\n    </script>\n</body>\n</html>`
    );
    
    fs.writeFileSync(filePath, content);
    enhanced++;
    console.log(`Enhanced: ${file}`);
});

console.log(`\n========== SUMMARY ==========`);
console.log(`Total files: ${files.length}`);
console.log(`Enhanced with premium features: ${enhanced}`);
console.log(`Already enhanced (skipped): ${skipped}`);
console.log(`\nPremium features added:`);
console.log(`✓ Scroll progress indicator`);
console.log(`✓ Stagger animations for cards`);
console.log(`✓ Skill bar animations`);
console.log(`✓ Magnetic button effects`);
console.log(`✓ 3D card tilt on hover`);
console.log(`✓ Counter animation for stats`);
console.log(`✓ Lazy load blur effect`);
console.log(`✓ Image zoom on hover`);
console.log(`✓ Glassmorphism card styles`);
console.log(`✓ Touch device optimizations`);
console.log(`✓ High contrast mode support`);
console.log(`✓ Container query support`);
