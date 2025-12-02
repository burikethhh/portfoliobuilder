const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'templates');
const generatedDir = path.join(__dirname, 'templates-generated');

let totalFixed = 0;

function polishTemplate(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Fix 1: Fix malformed meta description
    if (content.includes('{bio}}')) {
        content = content.replace(/\{\{jobTitle\}\}\{bio\}\}/g, '{{jobTitle}}. {{bio}}');
        modified = true;
    }
    
    // Fix 2: Fix double spaces
    content = content.replace(/  +/g, ' ');
    
    // Fix 3: Fix empty href in social links
    if (content.includes('href=""')) {
        content = content.replace(/href=""\s+(class="social-link"|title=)/g, 'href="{{website}}" $1');
        modified = true;
    }
    
    // Fix 4: Ensure consistent spacing in CSS
    content = content.replace(/\{\s*\n\s*\}/g, '{ }');
    
    // Fix 5: Remove trailing whitespace
    content = content.split('\n').map(line => line.trimEnd()).join('\n');
    
    // Fix 6: Fix broken template variables
    content = content.replace(/\{\{(\w+)\}\}\s*\{/g, '{{$1}} {');
    
    // Fix 7: Ensure all images have proper alt text
    content = content.replace(/alt=""\s+/g, 'alt="{{fullName}}" ');
    content = content.replace(/alt="Profile"/g, 'alt="{{fullName}} - Professional Profile"');
    content = content.replace(/alt="Project"/g, 'alt="Project Screenshot"');
    
    // Fix 8: Fix any remaining CSS syntax issues
    content = content.replace(/;\s*;/g, ';');
    content = content.replace(/\n{3,}/g, '\n\n');
    
    // Fix 9: Ensure proper button text
    content = content.replace(/>Get In Touch<\/a>/g, '>Contact Me</a>');
    
    // Fix 10: Add missing aria-labels where needed
    if (content.includes('menu-toggle') && !content.includes('aria-label="Toggle menu"')) {
        content = content.replace(
            /class="menu-toggle"/g,
            'class="menu-toggle" aria-label="Toggle menu" aria-expanded="false"'
        );
        modified = true;
    }
    
    // Enhancement 1: Optimize loading attribute
    content = content.replace(/loading="lazy"\s+src=/g, 'src=');
    content = content.replace(/src="([^"]+)"\s+alt=/g, 'loading="lazy" src="$1" alt=');
    
    // Enhancement 2: Add decoding attribute to images
    content = content.replace(/(<img[^>]+)(>)/g, (match, p1, p2) => {
        if (!p1.includes('decoding=')) {
            return p1 + ' decoding="async"' + p2;
        }
        return match;
    });
    
    // Enhancement 3: Ensure consistent quote style in HTML attributes
    content = content.replace(/=([a-zA-Z0-9_-]+)(\s|>)/g, '="$1"$2');
    
    if (modified) {
        fs.writeFileSync(filePath, content);
        return true;
    }
    
    return false;
}

console.log('========== POLISHING TEMPLATES FOLDER ==========\n');
const templateFiles = fs.readdirSync(templatesDir).filter(f => f.endsWith('.html') && !f.endsWith('.bak'));
let templatesFixed = 0;
templateFiles.forEach(file => {
    const filePath = path.join(templatesDir, file);
    if (polishTemplate(filePath)) {
        templatesFixed++;
        console.log(`Polished: ${file}`);
    }
});

console.log('\n========== POLISHING TEMPLATES-GENERATED FOLDER ==========\n');
const generatedFiles = fs.readdirSync(generatedDir).filter(f => f.endsWith('.html'));
let generatedFixed = 0;
generatedFiles.forEach(file => {
    const filePath = path.join(generatedDir, file);
    if (polishTemplate(filePath)) {
        generatedFixed++;
    }
});

if (generatedFixed > 0) {
    console.log(`Polished: ${generatedFixed} generated templates`);
}

console.log('\n========== POLISH SUMMARY ==========');
console.log(`Templates folder: ${templatesFixed}/${templateFiles.length} polished`);
console.log(`Generated folder: ${generatedFixed}/${generatedFiles.length} polished`);
console.log(`Total files polished: ${templatesFixed + generatedFixed}`);
console.log('\n✓ Meta descriptions fixed');
console.log('✓ Alt text improved');
console.log('✓ ARIA labels added');
console.log('✓ Image loading optimized');
console.log('✓ Whitespace cleaned');
console.log('✓ CSS syntax polished');
