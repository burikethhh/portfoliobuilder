const fs = require('fs');
const path = require('path');

const templateDir = './templates-generated';
let totalFixed = 0;
let issuesFound = {
    visibleSpans: 0,
    brokenNav: 0,
    missingStyles: 0,
    duplicateCode: 0
};

function fixGeneratedTemplate(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    const filename = path.basename(filePath);
    
    // Fix 1: Remove ALL visible span tags in meta tags
    const patterns = [
        // Meta description with spans
        {
            pattern: /<meta name="description" content="<span data-content="[^"]+">(\{\{[^}]+\}\})<\/span> - <span data-content="[^"]+">(\{\{[^}]+\}\})<\/span>\. ([^"]+)">/g,
            replace: '<meta name="description" content="$1 - $2. $3">',
            issue: 'visibleSpans'
        },
        // Meta og:title with spans
        {
            pattern: /<meta property="og:title" content="<span data-content="[^"]+">(\{\{[^}]+\}\})<\/span> - ([^"]+)">/g,
            replace: '<meta property="og:title" content="$1 - $2">',
            issue: 'visibleSpans'
        },
        // Any remaining spans in attributes
        {
            pattern: /(<meta[^>]+content=")(<span[^>]+>)([^<]+)(<\/span>)(")/g,
            replace: '$1$3$5',
            issue: 'visibleSpans'
        },
        // Title with spans
        {
            pattern: /<title><span[^>]+>([^<]+)<\/span>([^<]*)<\/title>/g,
            replace: '<title>$1$2</title>',
            issue: 'visibleSpans'
        }
    ];
    
    patterns.forEach(({pattern, replace, issue}) => {
        if (pattern.test(content)) {
            content = content.replace(pattern, replace);
            issuesFound[issue]++;
            modified = true;
        }
    });
    
    // Fix 2: Ensure navigation styles match the filename
    const navStyle = filename.match(/(centered|hamburger|sidebar|minimal|fixed-solid|fixed-transparent)/)?.[1];
    
    if (navStyle) {
        // Check if nav style is properly implemented
        const hasNavStyle = checkNavStyle(content, navStyle);
        if (!hasNavStyle) {
            content = injectNavStyle(content, navStyle);
            issuesFound.brokenNav++;
            modified = true;
        }
    }
    
    // Fix 3: Remove duplicate loading attributes
    const duplicateLoading = /loading="lazy"[^>]+loading="lazy"/g;
    if (duplicateLoading.test(content)) {
        content = content.replace(/(<img[^>]+)loading="lazy"([^>]+)loading="lazy"/g, '$1loading="lazy"$2');
        issuesFound.duplicateCode++;
        modified = true;
    }
    
    // Fix 4: Remove duplicate decoding attributes
    const duplicateDecoding = /decoding="async"[^>]+decoding="async"/g;
    if (duplicateDecoding.test(content)) {
        content = content.replace(/(<img[^>]+)decoding="async"([^>]+)decoding="async"/g, '$1decoding="async"$2');
        issuesFound.duplicateCode++;
        modified = true;
    }
    
    // Fix 5: Ensure proper CSS variable usage
    if (!content.includes(':root {') && content.includes('{{primaryColor}}')) {
        const cssVars = `
 :root {
 --primary: {{primaryColor}};
 --secondary: {{secondaryColor}};
 --bg: {{bgColor}};
 --text: {{textColor}};
 --border-radius: {{borderRadius}};
 }
`;
        content = content.replace(/(<style>\s*\*\s*{)/, cssVars + '\n $1');
        issuesFound.missingStyles++;
        modified = true;
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        totalFixed++;
        return true;
    }
    
    return false;
}

function checkNavStyle(content, style) {
    switch(style) {
        case 'hamburger':
            return content.includes('.hamburger') || content.includes('#menu-toggle');
        case 'sidebar':
            return content.includes('position: fixed') && (content.includes('left: 0') || content.includes('right: 0')) && content.includes('height: 100vh');
        case 'centered':
            return content.includes('text-align: center') || content.includes('justify-content: center');
        case 'minimal':
            return content.includes('nav') && content.includes('minimal');
        case 'fixed-solid':
            return content.includes('position: fixed') && content.includes('background:') && !content.includes('transparent');
        case 'fixed-transparent':
            return content.includes('position: fixed') && (content.includes('transparent') || content.includes('rgba'));
        default:
            return true;
    }
}

function injectNavStyle(content, style) {
    const navStyles = {
        'hamburger': `
 /* Hamburger Menu Style */
 .hamburger { display: none; flex-direction: column; cursor: pointer; z-index: 1001; }
 .hamburger span { width: 25px; height: 3px; background: white; margin: 3px 0; transition: 0.3s; }
 .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
 .hamburger.active span:nth-child(2) { opacity: 0; }
 .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(7px, -6px); }
 @media (max-width: 768px) {
 .hamburger { display: flex; }
 nav ul { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: rgba(0,0,0,0.95); flex-direction: column; justify-content: center; align-items: center; gap: 2rem; }
 nav ul.active { display: flex; }
 nav a { font-size: 1.5rem; }
 }`,
        'sidebar': `
 /* Sidebar Navigation Style */
 nav { position: fixed; left: 0; top: 0; width: 250px; height: 100vh; background: rgba(0,0,0,0.9); padding: 2rem 1rem; z-index: 1000; overflow-y: auto; }
 nav ul { flex-direction: column; gap: 1rem; }
 main, .content { margin-left: 270px; }
 section { margin-left: 0; }
 @media (max-width: 768px) { 
 nav { width: 100%; height: auto; position: relative; padding: 1rem; } 
 nav ul { flex-direction: row; flex-wrap: wrap; justify-content: center; }
 main, .content { margin-left: 0; } 
 }`,
        'centered': `
 /* Centered Navigation Style */
 nav { text-align: center; }
 nav .container { justify-content: center; }
 nav ul { justify-content: center; margin: 0 auto; }
 nav .logo { position: absolute; left: 2rem; }`,
        'minimal': `
 /* Minimal Navigation Style */
 nav { background: transparent; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
 nav a { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 400; }
 nav .logo { font-size: 1.2rem; }`,
        'fixed-solid': `
 /* Fixed Solid Navigation Style */
 nav { position: fixed; top: 0; width: 100%; background: #000; box-shadow: 0 2px 10px rgba(0,0,0,0.5); border-bottom: 1px solid rgba(255,255,255,0.1); }
 body { padding-top: 80px; }`,
        'fixed-transparent': `
 /* Fixed Transparent Navigation Style */
 nav { position: fixed; top: 0; width: 100%; background: rgba(0,0,0,0.3); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-bottom: 1px solid rgba(255,255,255,0.1); }
 body { padding-top: 80px; }`
    };
    
    const styleToInject = navStyles[style] || '';
    
    // Inject before closing </style> tag
    if (styleToInject) {
        content = content.replace('</style>', styleToInject + '\n </style>');
    }
    
    // For hamburger, also inject HTML if needed
    if (style === 'hamburger' && !content.includes('hamburger')) {
        const hamburgerHTML = `
 <div class="hamburger" onclick="this.classList.toggle('active');document.querySelector('nav ul').classList.toggle('active')">
 <span></span><span></span><span></span>
 </div>`;
        content = content.replace(/(<nav[^>]*>[\s\S]*?<div class="container">)/, '$1' + hamburgerHTML);
    }
    
    return content;
}

// Process all generated templates
console.log('🔧 Fixing generated templates...\n');

if (!fs.existsSync(templateDir)) {
    console.log(`❌ Directory not found: ${templateDir}`);
    process.exit(1);
}

const files = fs.readdirSync(templateDir).filter(f => f.endsWith('.html'));

console.log(`📁 Found ${files.length} template files\n`);

files.forEach(file => {
    const filePath = path.join(templateDir, file);
    if (fixGeneratedTemplate(filePath)) {
        console.log(`  ✅ ${file}`);
    }
});

console.log(`\n✨ Complete!`);
console.log(`📊 Summary:`);
console.log(`   - Fixed ${totalFixed} files`);
console.log(`   - Visible span tags: ${issuesFound.visibleSpans}`);
console.log(`   - Navigation issues: ${issuesFound.brokenNav}`);
console.log(`   - Missing styles: ${issuesFound.missingStyles}`);
console.log(`   - Duplicate code: ${issuesFound.duplicateCode}`);
