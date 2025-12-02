const fs = require('fs');
const path = require('path');

const templateDir = './templates-generated';
let enhancementsMade = {
    addedAccessibility: 0,
    fixedResponsive: 0,
    addedAnimations: 0,
    improvedNav: 0
};

function enhanceTemplate(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    const filename = path.basename(filePath);
    
    // Enhancement 1: Add skip-to-content link if missing
    if (!content.includes('skip-to-content') && content.includes('<body')) {
        const skipLink = `<a href="#main-content" class="skip-to-content">Skip to main content</a>`;
        content = content.replace('<body', skipLink + '\n<body');
        
        // Add skip link styles
        const skipStyles = `
 /* Skip to content link */
 .skip-to-content {
 position: absolute;
 top: -40px;
 left: 0;
 background: var(--primary);
 color: white;
 padding: 8px;
 text-decoration: none;
 z-index: 100;
 }
 .skip-to-content:focus {
 top: 0;
 }`;
        content = content.replace('</style>', skipStyles + '\n </style>');
        enhancementsMade.addedAccessibility++;
        modified = true;
    }
    
    // Enhancement 2: Ensure main content has proper ID
    if (!content.includes('id="main-content"')) {
        content = content.replace(/<main[^>]*>/, '<main id="main-content">');
        modified = true;
    }
    
    // Enhancement 3: Add smooth scroll behavior if missing
    if (!content.includes('scroll-behavior: smooth')) {
        content = content.replace('html {', 'html { scroll-behavior: smooth;');
        modified = true;
    }
    
    // Enhancement 4: Ensure responsive images
    if (content.includes('<img') && !content.includes('max-width: 100%')) {
        const imgStyles = `
 img { max-width: 100%; height: auto; }`;
        content = content.replace('</style>', imgStyles + '\n </style>');
        enhancementsMade.fixedResponsive++;
        modified = true;
    }
    
    // Enhancement 5: Add print styles
    if (!content.includes('@media print')) {
        const printStyles = `
 @media print {
 nav, .hamburger { display: none !important; }
 body { background: white; color: black; }
 * { box-shadow: none !important; }
 }`;
        content = content.replace('</style>', printStyles + '\n </style>');
        modified = true;
    }
    
    // Enhancement 6: Fix hamburger menu for better mobile experience
    if (filename.includes('hamburger')) {
        // Add mobile-friendly JavaScript if missing
        if (!content.includes('menu-toggle')) {
            const mobileScript = `
 <script>
 document.addEventListener('DOMContentLoaded', function() {
 const hamburger = document.querySelector('.hamburger');
 const navMenu = document.querySelector('nav ul');
 if (hamburger && navMenu) {
 hamburger.addEventListener('click', function() {
 this.classList.toggle('active');
 navMenu.classList.toggle('active');
 document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
 });
 // Close menu when clicking outside
 document.addEventListener('click', function(e) {
 if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
 hamburger.classList.remove('active');
 navMenu.classList.remove('active');
 document.body.style.overflow = '';
 }
 });
 // Close menu when clicking a link
 navMenu.querySelectorAll('a').forEach(link => {
 link.addEventListener('click', function() {
 hamburger.classList.remove('active');
 navMenu.classList.remove('active');
 document.body.style.overflow = '';
 });
 });
 }
 });
 </script>`;
            content = content.replace('</body>', mobileScript + '\n</body>');
            enhancementsMade.improvedNav++;
            modified = true;
        }
    }
    
    // Enhancement 7: Add loading animation
    if (!content.includes('page-loader') && !filename.includes('minimal')) {
        const loaderHTML = `
 <div class="page-loader">
 <div class="loader"></div>
 </div>`;
        content = content.replace('<body', loaderHTML + '\n<body');
        
        const loaderStyles = `
 .page-loader {
 position: fixed;
 top: 0;
 left: 0;
 width: 100%;
 height: 100%;
 background: var(--bg);
 display: flex;
 align-items: center;
 justify-content: center;
 z-index: 9999;
 transition: opacity 0.3s, visibility 0.3s;
 }
 .page-loader.loaded {
 opacity: 0;
 visibility: hidden;
 }
 .loader {
 width: 50px;
 height: 50px;
 border: 4px solid rgba(255,255,255,0.1);
 border-top-color: var(--primary);
 border-radius: 50%;
 animation: spin 1s linear infinite;
 }
 @keyframes spin {
 to { transform: rotate(360deg); }
 }`;
        content = content.replace('</style>', loaderStyles + '\n </style>');
        
        const loaderScript = `
 <script>
 window.addEventListener('load', function() {
 const loader = document.querySelector('.page-loader');
 if (loader) {
 loader.classList.add('loaded');
 setTimeout(() => loader.remove(), 300);
 }
 });
 </script>`;
        content = content.replace('</body>', loaderScript + '\n</body>');
        enhancementsMade.addedAnimations++;
        modified = true;
    }
    
    // Enhancement 8: Add focus visible styles
    if (!content.includes(':focus-visible')) {
        const focusStyles = `
 *:focus-visible {
 outline: 2px solid var(--primary);
 outline-offset: 2px;
 }`;
        content = content.replace('</style>', focusStyles + '\n </style>');
        modified = true;
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        return true;
    }
    
    return false;
}

console.log('🎨 Enhancing generated templates...\n');

if (!fs.existsSync(templateDir)) {
    console.log(`❌ Directory not found: ${templateDir}`);
    process.exit(1);
}

const files = fs.readdirSync(templateDir).filter(f => f.endsWith('.html'));
let enhanced = 0;

files.forEach(file => {
    const filePath = path.join(templateDir, file);
    if (enhanceTemplate(filePath)) {
        enhanced++;
    }
});

console.log(`✨ Enhanced ${enhanced} templates!\n`);
console.log(`📊 Enhancements Applied:`);
console.log(`   - Accessibility improvements: ${enhancementsMade.addedAccessibility}`);
console.log(`   - Responsive fixes: ${enhancementsMade.fixedResponsive}`);
console.log(`   - Animations added: ${enhancementsMade.addedAnimations}`);
console.log(`   - Navigation improvements: ${enhancementsMade.improvedNav}`);
