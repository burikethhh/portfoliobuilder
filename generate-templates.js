/**
 * Template Generator Script
 * Generates multiple template variations by combining base templates with different navigation styles
 * 
 * Usage: node generate-templates.js
 * 
 * This will create: 42 base templates × 6 nav styles = 252 template variations
 */

const fs = require('fs');
const path = require('path');

// Directory paths
const TEMPLATES_DIR = path.join(__dirname, 'templates');
const GENERATED_DIR = path.join(__dirname, 'templates-generated');

// Navigation styles to apply
const NAV_STYLES = {
    'hamburger': {
        name: 'Hamburger Menu',
        css: `
        /* Hamburger Navigation Style */
        .hamburger-btn {
            display: none;
            flex-direction: column;
            gap: 5px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 10px;
            z-index: 1001;
        }
        .hamburger-btn span {
            width: 25px;
            height: 3px;
            background: currentColor;
            transition: 0.3s;
        }
        .mobile-nav {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(0,0,0,0.95);
            z-index: 1000;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 2rem;
        }
        .mobile-nav.active { display: flex; }
        .mobile-nav a { color: #fff; font-size: 1.5rem; text-decoration: none; }
        @media (max-width: 768px) {
            nav ul { display: none; }
            .hamburger-btn { display: flex; }
        }
        `,
        navHtml: `
        <button class="hamburger-btn" onclick="toggleMobileNav()">
            <span></span><span></span><span></span>
        </button>
        <div class="mobile-nav" id="mobileNav">
            <a href="#hero" onclick="toggleMobileNav()">Home</a>
            <a href="#about" onclick="toggleMobileNav()">About</a>
            <a href="#skills" onclick="toggleMobileNav()">Skills</a>
            <a href="#projects" onclick="toggleMobileNav()">Projects</a>
            <a href="#contact" onclick="toggleMobileNav()">Contact</a>
        </div>
        `,
        script: `
        <script>
        function toggleMobileNav() {
            document.getElementById('mobileNav').classList.toggle('active');
        }
        </script>
        `
    },
    'fixed-transparent': {
        name: 'Fixed Transparent',
        css: `
        /* Fixed Transparent Navigation */
        nav {
            position: fixed !important;
            top: 0 !important;
            width: 100% !important;
            background: transparent !important;
            backdrop-filter: blur(0) !important;
            transition: all 0.3s !important;
        }
        nav.scrolled {
            background: rgba(255,255,255,0.95) !important;
            backdrop-filter: blur(10px) !important;
            box-shadow: 0 2px 20px rgba(0,0,0,0.1) !important;
        }
        `,
        script: `
        <script>
        window.addEventListener('scroll', function() {
            const nav = document.querySelector('nav');
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
        </script>
        `
    },
    'fixed-solid': {
        name: 'Fixed Solid',
        css: `
        /* Fixed Solid Navigation */
        nav {
            position: fixed !important;
            top: 0 !important;
            width: 100% !important;
            background: #1a1a1a !important;
            box-shadow: 0 2px 20px rgba(0,0,0,0.2) !important;
        }
        nav .logo, nav a { color: #fff !important; }
        nav a:hover { color: var(--primary) !important; }
        `
    },
    'sidebar': {
        name: 'Sidebar Navigation',
        css: `
        /* Sidebar Navigation */
        nav {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 80px !important;
            height: 100vh !important;
            background: #1a1a1a !important;
            flex-direction: column !important;
            padding: 2rem 0 !important;
            justify-content: space-between !important;
        }
        nav .logo {
            writing-mode: vertical-lr !important;
            transform: rotate(180deg) !important;
            font-size: 0.9rem !important;
            color: #fff !important;
        }
        nav ul {
            flex-direction: column !important;
            gap: 1.5rem !important;
        }
        nav a {
            writing-mode: vertical-lr !important;
            transform: rotate(180deg) !important;
            color: #888 !important;
            font-size: 0.8rem !important;
        }
        nav a:hover { color: var(--primary) !important; }
        .main, main, section, .hero { margin-left: 80px !important; }
        @media (max-width: 768px) {
            nav { display: none !important; }
            .main, main, section, .hero { margin-left: 0 !important; }
        }
        `
    },
    'minimal': {
        name: 'Minimal Navigation',
        css: `
        /* Minimal Navigation */
        nav {
            position: absolute !important;
            top: 0 !important;
            width: 100% !important;
            background: transparent !important;
            padding: 2rem 4rem !important;
        }
        nav .logo { font-size: 1rem !important; font-weight: 500 !important; }
        nav ul { gap: 3rem !important; }
        nav a { 
            font-size: 0.8rem !important; 
            letter-spacing: 2px !important; 
            text-transform: uppercase !important;
            opacity: 0.7 !important;
        }
        nav a:hover { opacity: 1 !important; }
        `
    },
    'centered': {
        name: 'Centered Navigation',
        css: `
        /* Centered Navigation */
        nav {
            position: fixed !important;
            top: 2rem !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: auto !important;
            background: #fff !important;
            padding: 1rem 2rem !important;
            border-radius: 50px !important;
            box-shadow: 0 5px 30px rgba(0,0,0,0.1) !important;
        }
        nav .logo { display: none !important; }
        nav ul { gap: 2rem !important; }
        nav a { font-size: 0.85rem !important; font-weight: 500 !important; }
        `
    }
};

// Get list of base templates
function getBaseTemplates() {
    const files = fs.readdirSync(TEMPLATES_DIR);
    return files.filter(f => f.endsWith('.html'));
}

// Inject navigation style into template
function injectNavStyle(templateContent, styleName, styleConfig) {
    let modified = templateContent;
    
    // Inject CSS before </style>
    if (styleConfig.css) {
        modified = modified.replace('</style>', `${styleConfig.css}\n</style>`);
    }
    
    // Inject additional nav HTML after <nav> opening (if exists)
    if (styleConfig.navHtml) {
        modified = modified.replace(/<\/nav>/i, `${styleConfig.navHtml}</nav>`);
    }
    
    // Inject script before </body>
    if (styleConfig.script) {
        modified = modified.replace('</body>', `${styleConfig.script}\n</body>`);
    }
    
    return modified;
}

// Generate all template variations
function generateTemplates() {
    // Create output directory if it doesn't exist
    if (!fs.existsSync(GENERATED_DIR)) {
        fs.mkdirSync(GENERATED_DIR, { recursive: true });
    }
    
    const baseTemplates = getBaseTemplates();
    let totalGenerated = 0;
    
    console.log('🚀 Template Generator Starting...\n');
    console.log(`📁 Base templates found: ${baseTemplates.length}`);
    console.log(`🎨 Navigation styles: ${Object.keys(NAV_STYLES).length}`);
    console.log(`📊 Total variations to generate: ${baseTemplates.length * Object.keys(NAV_STYLES).length}\n`);
    
    baseTemplates.forEach(templateFile => {
        const templateName = path.basename(templateFile, '.html');
        const templatePath = path.join(TEMPLATES_DIR, templateFile);
        const templateContent = fs.readFileSync(templatePath, 'utf8');
        
        Object.entries(NAV_STYLES).forEach(([styleName, styleConfig]) => {
            const newFileName = `${templateName}-${styleName}.html`;
            const newFilePath = path.join(GENERATED_DIR, newFileName);
            
            const modifiedContent = injectNavStyle(templateContent, styleName, styleConfig);
            fs.writeFileSync(newFilePath, modifiedContent);
            
            totalGenerated++;
        });
        
        console.log(`✅ Generated 6 variations for: ${templateName}`);
    });
    
    console.log(`\n🎉 Complete! Generated ${totalGenerated} template variations in /templates-generated/`);
    
    // Generate template list for builder.js
    generateTemplateList();
}

// Generate a list of all templates for builder.js
function generateTemplateList() {
    const generated = fs.readdirSync(GENERATED_DIR).filter(f => f.endsWith('.html'));
    const base = fs.readdirSync(TEMPLATES_DIR).filter(f => f.endsWith('.html'));
    
    const templateList = {
        base: base.map(f => ({
            file: f,
            name: formatTemplateName(path.basename(f, '.html'))
        })),
        generated: generated.map(f => ({
            file: f,
            name: formatTemplateName(path.basename(f, '.html'))
        }))
    };
    
    const listPath = path.join(__dirname, 'template-list.json');
    fs.writeFileSync(listPath, JSON.stringify(templateList, null, 2));
    console.log(`📋 Template list saved to template-list.json`);
}

// Format template name for display
function formatTemplateName(filename) {
    return filename
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Run the generator
generateTemplates();
