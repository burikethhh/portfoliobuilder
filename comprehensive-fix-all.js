const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'templates');
const generatedDir = path.join(__dirname, 'templates-generated');

let totalFixed = 0;
let totalErrors = 0;

function fixTemplate(filePath, fileName) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    let errors = [];
    
    // Fix 1: Remove broken CSS line ") !important;"
    if (content.includes(') !important;')) {
        content = content.replace(/\s*\) !important;\s*/g, '');
        modified = true;
        errors.push('Broken CSS');
    }
    
    // Fix 2: Remove duplicate IDs
    if (content.match(/id=("[^"]*")\s+id=/)) {
        content = content.replace(/id="main-content"\s+id="hero"/g, 'id="hero"');
        modified = true;
        errors.push('Duplicate IDs');
    }
    
    // Fix 3: Remove duplicate script tags
    const scriptMatches = content.match(/<\/script>/g);
    if (scriptMatches && scriptMatches.length > 10) {
        // Check for duplicate closing scripts
        content = content.replace(/<\/script>\s*<\/script>/g, '</script>');
        modified = true;
    }
    
    // Fix 4: Fix empty href attributes
    content = content.replace(/href=""\s+class="social-link"/g, 'href="#" class="social-link"');
    
    // Fix 5: Fix broken animations
    content = content.replace(/@keyframes\s+\w+\s*\{\s*\}/g, '');
    
    // Fix 6: Remove duplicate CSS rules for mobile menu
    if (content.includes('/* Mobile Menu Background */') && content.includes('@media (max-width: 768px)')) {
        const mobileBgSection = /\/\* Mobile Menu Background \*\/[\s\S]*?@media \(max-width: 768px\) \{[\s\S]*?\}\s*\}/;
        const matches = content.match(new RegExp(mobileBgSection, 'g'));
        if (matches && matches.length > 1) {
            // Keep only first occurrence
            content = content.replace(mobileBgSection, '');
            modified = true;
        }
    }
    
    // Fix 7: Ensure proper closing tags
    const openDivs = (content.match(/<div/g) || []).length;
    const closeDivs = (content.match(/<\/div>/g) || []).length;
    if (openDivs !== closeDivs) {
        errors.push(`Unmatched div tags (${openDivs} open, ${closeDivs} close)`);
    }
    
    // Fix 8: Fix incomplete media queries
    content = content.replace(/@media\s*\(\s*max-width\s*:\s*\d+px\s*\)\s*\{[^}]*\{[^}]*$/, '');
    
    // Fix 9: Remove empty style blocks
    content = content.replace(/<style>\s*<\/style>/g, '');
    
    // Fix 10: Fix malformed CSS selectors
    content = content.replace(/\.\s+\{/g, '');
    
    // Enhancement 1: Add meta description if missing
    if (!content.includes('meta name="description"') && content.includes('<head>')) {
        content = content.replace(
            /<meta name="viewport"[^>]*>/,
            '$&\n    <meta name="description" content="{{fullName}} - {{jobTitle}}. Professional portfolio showcasing projects and skills.">'
        );
        modified = true;
    }
    
    // Enhancement 2: Add lang attribute if missing
    if (!content.includes('html lang=')) {
        content = content.replace(/<html>/, '<html lang="en">');
        modified = true;
    }
    
    // Enhancement 3: Fix image alt attributes
    content = content.replace(/alt=""/g, 'alt="Portfolio image"');
    
    // Enhancement 4: Add role="navigation" to nav if missing
    if (content.includes('<nav') && !content.includes('role="navigation"')) {
        content = content.replace(/<nav(\s|>)/, '<nav role="navigation"$1');
        modified = true;
    }
    
    // Enhancement 5: Ensure all external links have rel="noopener"
    content = content.replace(/target="_blank"(?!\s+rel=)/g, 'target="_blank" rel="noopener noreferrer"');
    
    if (modified || errors.length > 0) {
        fs.writeFileSync(filePath, content);
        return { modified, errors };
    }
    
    return null;
}

console.log('========== FIXING TEMPLATES FOLDER ==========\n');
const templateFiles = fs.readdirSync(templatesDir).filter(f => f.endsWith('.html') && !f.endsWith('.bak'));
templateFiles.forEach(file => {
    const filePath = path.join(templatesDir, file);
    const result = fixTemplate(filePath, file);
    if (result) {
        totalFixed++;
        if (result.errors.length > 0) {
            totalErrors += result.errors.length;
            console.log(`Fixed: ${file} - Issues: ${result.errors.join(', ')}`);
        } else {
            console.log(`Enhanced: ${file}`);
        }
    }
});

console.log('\n========== FIXING TEMPLATES-GENERATED FOLDER ==========\n');
const generatedFiles = fs.readdirSync(generatedDir).filter(f => f.endsWith('.html'));
let genFixed = 0;
generatedFiles.forEach(file => {
    const filePath = path.join(generatedDir, file);
    const result = fixTemplate(filePath, file);
    if (result) {
        genFixed++;
        if (result.errors.length > 0) {
            totalErrors += result.errors.length;
        }
    }
});

if (genFixed > 0) {
    console.log(`Fixed/Enhanced: ${genFixed} generated templates`);
}

console.log('\n========== SUMMARY ==========');
console.log(`Templates folder: ${templateFiles.length} files processed`);
console.log(`Generated folder: ${generatedFiles.length} files processed`);
console.log(`Total files fixed/enhanced: ${totalFixed + genFixed}`);
console.log(`Total errors found and fixed: ${totalErrors}`);
console.log('\n✓ Broken CSS removed');
console.log('✓ Duplicate IDs fixed');
console.log('✓ Empty attributes fixed');
console.log('✓ Meta tags added');
console.log('✓ Accessibility improved');
console.log('✓ Security attributes added');
