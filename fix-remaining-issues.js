const fs = require('fs');
const path = require('path');

const templatesDir = path.join(__dirname, 'templates');

// Files with issues
const filesToFix = [
    'cyberpunk.html',
    'gradient-glow.html',
    'industrial-dark.html',
    'magazine-style.html',
    'mono-dev.html',
    'neon-brutalist.html',
    'playful-pop.html',
    'portfolio-grid.html',
    'rounded-clean.html',
    'sidebar-dark.html',
    'sidebar-light.html',
    'split-screen.html',
    'swiss-minimal.html',
    'tech-stack.html',
    'warm-earth.html'
];

let fixed = 0;

filesToFix.forEach(file => {
    const filePath = path.join(templatesDir, file);
    if (!fs.existsSync(filePath)) return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Fix 1: Add loading="lazy" to all images except the hero/profile image
    if (!content.includes('loading="lazy"')) {
        // Add to project images and other images (not profile pic)
        content = content.replace(
            /<img\s+(?!.*profile-pic)(?!.*loading=)([^>]*src="[^"]+")([^>]*)>/gi,
            '<img loading="lazy" $1$2>'
        );
        modified = true;
    }
    
    // Fix 2: Add rel="noopener noreferrer" to all target="_blank" links
    content = content.replace(
        /target="_blank"(?!\s+rel="noopener)/g,
        'target="_blank" rel="noopener noreferrer"'
    );
    
    // Fix 3: Ensure social links have proper attributes
    content = content.replace(
        /(<a\s+href="{{[^}]+}}"[^>]*class="social-link"[^>]*)(?!.*rel="noopener")>/g,
        '$1 target="_blank" rel="noopener noreferrer">'
    );
    
    // Fix 4: Add decoding="async" to images if missing
    content = content.replace(
        /<img(?![^>]*decoding=)([^>]+)>/g,
        '<img decoding="async"$1>'
    );
    
    // Fix 5: Optimize image loading for profile pictures
    content = content.replace(
        /(<img[^>]*class="profile[^"]*"[^>]*)>/g,
        '$1 fetchpriority="high">'
    );
    
    if (modified || content !== fs.readFileSync(filePath, 'utf8')) {
        fs.writeFileSync(filePath, content);
        fixed++;
        console.log(`Fixed: ${file}`);
    }
});

console.log(`\n========== SUMMARY ==========`);
console.log(`Total files fixed: ${fixed}`);
console.log(`✓ Lazy loading added to images`);
console.log(`✓ rel="noopener noreferrer" added to external links`);
console.log(`✓ Image decoding optimized`);
console.log(`✓ Profile image priority set`);
