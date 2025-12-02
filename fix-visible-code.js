const fs = require('fs');
const path = require('path');

// Directories to process
const templateDirs = [
    './templates',
    './templates-generated'
];

let totalFixed = 0;

function fixTemplate(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Fix 1: Remove span tags from alt attributes
    // Pattern: alt="<span data-content="something">{{placeholder}}</span>"
    // Replace with: alt="{{placeholder}}"
    const altPattern = /alt="<span data-content="[^"]+">(\{\{[^}]+\}\})<\/span>"/g;
    if (altPattern.test(content)) {
        content = content.replace(altPattern, 'alt="$1"');
        modified = true;
    }
    
    // Fix 2: Remove span tags from title attributes
    const titlePattern = /title="<span data-content="[^"]+">(\{\{[^}]+\}\})<\/span>"/g;
    if (titlePattern.test(content)) {
        content = content.replace(titlePattern, 'title="$1"');
        modified = true;
    }
    
    // Fix 3: Remove span tags from href attributes (except mailto: and tel:)
    const hrefPattern = /href="<span data-content="[^"]+">(\{\{[^}]+\}\})<\/span>"/g;
    if (hrefPattern.test(content)) {
        content = content.replace(hrefPattern, 'href="$1"');
        modified = true;
    }
    
    // Fix 4: Remove span tags from content attributes
    const contentPattern = /content="<span data-content="[^"]+">(\{\{[^}]+\}\})<\/span>"/g;
    if (contentPattern.test(content)) {
        content = content.replace(contentPattern, 'content="$1"');
        modified = true;
    }
    
    // Fix 5: Fix meta description with visible spans
    const metaDescPattern = /<meta name="description" content="<span[^>]+>([^<]+)<\/span> - <span[^>]+>([^<]+)<\/span>\. <span[^>]+>([^<]+)<\/span>">/g;
    if (metaDescPattern.test(content)) {
        content = content.replace(metaDescPattern, '<meta name="description" content="$1 - $2. $3">');
        modified = true;
    }
    
    // Fix 6: Fix meta keywords with visible spans
    const metaKeyPattern = /<meta name="keywords" content="<span[^>]+>([^<]+)<\/span>, portfolio, <span[^>]+>([^<]+)<\/span>, web developer, software engineer">/g;
    if (metaKeyPattern.test(content)) {
        content = content.replace(metaKeyPattern, '<meta name="keywords" content="$1, portfolio, $2, web developer, software engineer">');
        modified = true;
    }
    
    // Fix 7: Fix meta author with visible spans
    const metaAuthorPattern = /<meta name="author" content="<span[^>]+>([^<]+)<\/span>">/g;
    if (metaAuthorPattern.test(content)) {
        content = content.replace(metaAuthorPattern, '<meta name="author" content="$1">');
        modified = true;
    }
    
    // Fix 8: Fix og:title with visible spans
    const ogTitlePattern = /<meta property="og:title" content="<span[^>]+>([^<]+)<\/span> - <span[^>]+>([^<]+)<\/span>">/g;
    if (ogTitlePattern.test(content)) {
        content = content.replace(ogTitlePattern, '<meta property="og:title" content="$1 - $2">');
        modified = true;
    }
    
    // Fix 9: Fix og:description with visible spans
    const ogDescPattern = /<meta property="og:description" content="<span[^>]+>([^<]+)<\/span>">/g;
    if (ogDescPattern.test(content)) {
        content = content.replace(ogDescPattern, '<meta property="og:description" content="$1">');
        modified = true;
    }
    
    // Fix 10: Fix og:url with visible spans
    const ogUrlPattern = /<meta property="og:url" content="<span[^>]+>([^<]+)<\/span>">/g;
    if (ogUrlPattern.test(content)) {
        content = content.replace(ogUrlPattern, '<meta property="og:url" content="$1">');
        modified = true;
    }
    
    // Fix 11: Fix canonical with visible spans
    const canonicalPattern = /<link rel="canonical" href="<span[^>]+>([^<]+)<\/span>">/g;
    if (canonicalPattern.test(content)) {
        content = content.replace(canonicalPattern, '<link rel="canonical" href="$1">');
        modified = true;
    }
    
    // Fix 12: Fix title tags with visible spans (complex)
    const titleTagPattern = /<title><span[^>]+>([^<]+)<\/span>(?: - <span[^>]+>([^<]+)<\/span>)?(.*?)<\/title>/g;
    if (titleTagPattern.test(content)) {
        content = content.replace(titleTagPattern, (match, p1, p2, p3) => {
            if (p2) {
                return `<title>${p1} - ${p2}${p3}</title>`;
            } else {
                return `<title>${p1}${p3}</title>`;
            }
        });
        modified = true;
    }
    
    // Fix 13: Remove nested data-content spans in text content (visible in browser)
    // Pattern like: Professional photo of <span data-content={{fullName}}"
    // This is malformed HTML - should be either just text or properly formed span
    const malformedPattern = /([^>])<span data-content=(\{\{[^}]+\}\})"[^>]*>/g;
    if (malformedPattern.test(content)) {
        content = content.replace(malformedPattern, '$1');
        modified = true;
    }
    
    // Fix 14: Clean up text with visible template code
    // Pattern: text <span data-content="field">{{field}}</span>
    // Where it appears as visible text instead of inside tags
    const visibleSpanPattern = /Professional photo of <span data-content="[^"]+">(\{\{[^}]+\}\})<\/span>"/g;
    if (visibleSpanPattern.test(content)) {
        content = content.replace(visibleSpanPattern, '{{profilePic}}" alt="$1"');
        modified = true;
    }
    
    if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        totalFixed++;
        return true;
    }
    
    return false;
}

// Process all templates
templateDirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        console.log(`⚠️  Directory not found: ${dir}`);
        return;
    }
    
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
    
    console.log(`\n📁 Processing ${dir}...`);
    
    files.forEach(file => {
        const filePath = path.join(dir, file);
        if (fixTemplate(filePath)) {
            console.log(`  ✅ Fixed: ${file}`);
        }
    });
});

console.log(`\n✨ Complete! Fixed ${totalFixed} template files.`);
