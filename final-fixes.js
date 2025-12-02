const fs = require('fs');
const path = require('path');

const templateDir = './templates-generated';
let fixed = 0;

function finalFix(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    const filename = path.basename(filePath);
    
    // Fix 1: Add missing CSS variables
    if (!content.includes(':root {') || !content.includes('--primary:')) {
        // Find the style tag and add variables after it
        const cssVars = `:root {
 --primary: {{primaryColor}};
 --secondary: {{secondaryColor}};
 --bg: {{bgColor}};
 --text: {{textColor}};
 --border-radius: {{borderRadius}};
 }
 `;
        
        if (content.includes('<style>')) {
            content = content.replace('<style>', '<style>\n ' + cssVars);
            modified = true;
        }
    }
    
    // Fix 2: Fix minimal-zen navigation detection
    if (filename.includes('minimal-zen') && !content.includes('Minimal Navigation')) {
        const minimalStyles = `
 /* Minimal Zen Navigation Style */
 nav { background: transparent; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
 nav a { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 400; }
 nav .logo { font-size: 1.2rem; }`;
        content = content.replace('</style>', minimalStyles + '\n </style>');
        modified = true;
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        fixed++;
        return true;
    }
    return false;
}

console.log('🔧 Applying final fixes...\n');

const files = fs.readdirSync(templateDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(templateDir, file);
    if (finalFix(filePath)) {
        console.log(`  ✅ ${file}`);
    }
});

console.log(`\n✨ Applied final fixes to ${fixed} templates!`);
