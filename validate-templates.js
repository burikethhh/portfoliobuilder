const fs = require('fs');
const path = require('path');

const templateDir = './templates-generated';

const validationResults = {
    total: 0,
    functional: 0,
    hasNavigation: 0,
    hasSkipLink: 0,
    responsive: 0,
    hasLoader: 0,
    correctNavStyle: 0,
    noVisibleCode: 0,
    issues: []
};

function validateTemplate(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const filename = path.basename(filePath);
    
    validationResults.total++;
    
    // Check 1: Basic functionality
    const hasBasicStructure = content.includes('<!DOCTYPE html') && 
                              content.includes('<head>') && 
                              content.includes('<body>') &&
                              content.includes('</html>');
    if (hasBasicStructure) validationResults.functional++;
    else validationResults.issues.push(`${filename}: Missing basic HTML structure`);
    
    // Check 2: Navigation exists
    const hasNav = content.includes('<nav');
    if (hasNav) validationResults.hasNavigation++;
    else validationResults.issues.push(`${filename}: Missing navigation`);
    
    // Check 3: Accessibility - skip link
    const hasSkipLink = content.includes('skip-to-content');
    if (hasSkipLink) validationResults.hasSkipLink++;
    
    // Check 4: Responsive
    const hasViewport = content.includes('viewport');
    const hasMediaQueries = content.includes('@media');
    if (hasViewport && hasMediaQueries) validationResults.responsive++;
    
    // Check 5: Page loader
    const hasLoader = content.includes('page-loader');
    if (hasLoader) validationResults.hasLoader++;
    
    // Check 6: Navigation style matches filename
    const navStyle = filename.match(/(centered|hamburger|sidebar|minimal|fixed-solid|fixed-transparent)/)?.[1];
    if (navStyle) {
        let hasCorrectStyle = false;
        switch(navStyle) {
            case 'hamburger':
                hasCorrectStyle = content.includes('.hamburger') && 
                                 content.includes('display: flex') &&
                                 content.includes('flex-direction: column');
                break;
            case 'sidebar':
                hasCorrectStyle = content.includes('position: fixed') && 
                                 (content.includes('left: 0') || content.includes('right: 0')) &&
                                 content.includes('height: 100vh');
                break;
            case 'centered':
                hasCorrectStyle = content.includes('justify-content: center') ||
                                 content.includes('text-align: center');
                break;
            case 'minimal':
                hasCorrectStyle = content.includes('Minimal Navigation');
                break;
            case 'fixed-solid':
                hasCorrectStyle = content.includes('position: fixed') && 
                                 content.includes('Fixed Solid Navigation');
                break;
            case 'fixed-transparent':
                hasCorrectStyle = content.includes('position: fixed') && 
                                 content.includes('backdrop-filter: blur') ||
                                 content.includes('Fixed Transparent Navigation');
                break;
        }
        if (hasCorrectStyle) validationResults.correctNavStyle++;
        else validationResults.issues.push(`${filename}: Navigation style doesn't match filename (${navStyle})`);
    }
    
    // Check 7: No visible code/markup
    const hasVisibleSpans = content.includes('<meta name="description" content="<span') ||
                           content.includes('<meta property="og:title" content="<span');
    if (!hasVisibleSpans) validationResults.noVisibleCode++;
    else validationResults.issues.push(`${filename}: Still has visible span tags in meta`);
    
    // Check 8: CSS Variables
    const hasCSSVars = content.includes(':root {') && 
                       content.includes('--primary:') &&
                       content.includes('--secondary:');
    if (!hasCSSVars) validationResults.issues.push(`${filename}: Missing CSS variables`);
    
    // Check 9: Builder API
    const hasBuilderAPI = content.includes('data-builder="ready"');
    if (!hasBuilderAPI) validationResults.issues.push(`${filename}: Missing builder API attribute`);
}

console.log('🔍 Validating all generated templates...\n');

if (!fs.existsSync(templateDir)) {
    console.log(`❌ Directory not found: ${templateDir}`);
    process.exit(1);
}

const files = fs.readdirSync(templateDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(templateDir, file);
    validateTemplate(filePath);
});

// Generate report
console.log('✅ VALIDATION REPORT\n');
console.log(`📊 Overall Statistics:`);
console.log(`   Total templates: ${validationResults.total}`);
console.log(`   Functional: ${validationResults.functional} (${Math.round(validationResults.functional/validationResults.total*100)}%)`);
console.log(`   Has Navigation: ${validationResults.hasNavigation} (${Math.round(validationResults.hasNavigation/validationResults.total*100)}%)`);
console.log(`   Has Skip Link: ${validationResults.hasSkipLink} (${Math.round(validationResults.hasSkipLink/validationResults.total*100)}%)`);
console.log(`   Responsive: ${validationResults.responsive} (${Math.round(validationResults.responsive/validationResults.total*100)}%)`);
console.log(`   Has Loader: ${validationResults.hasLoader} (${Math.round(validationResults.hasLoader/validationResults.total*100)}%)`);
console.log(`   Correct Nav Style: ${validationResults.correctNavStyle} (${Math.round(validationResults.correctNavStyle/validationResults.total*100)}%)`);
console.log(`   No Visible Code: ${validationResults.noVisibleCode} (${Math.round(validationResults.noVisibleCode/validationResults.total*100)}%)`);

if (validationResults.issues.length > 0) {
    console.log(`\n⚠️  Issues Found (${validationResults.issues.length}):`);
    // Group issues by type
    const issueTypes = {};
    validationResults.issues.forEach(issue => {
        const type = issue.split(':')[1].trim();
        if (!issueTypes[type]) issueTypes[type] = [];
        issueTypes[type].push(issue.split(':')[0]);
    });
    
    Object.keys(issueTypes).forEach(type => {
        console.log(`\n   ${type}:`);
        console.log(`   ${issueTypes[type].length} files affected`);
        if (issueTypes[type].length <= 5) {
            issueTypes[type].forEach(file => console.log(`     - ${file}`));
        } else {
            issueTypes[type].slice(0, 3).forEach(file => console.log(`     - ${file}`));
            console.log(`     ... and ${issueTypes[type].length - 3} more`);
        }
    });
} else {
    console.log(`\n✨ No issues found! All templates are functional.`);
}

// Calculate quality score
const qualityScore = Math.round((
    validationResults.functional +
    validationResults.hasNavigation +
    validationResults.hasSkipLink +
    validationResults.responsive +
    validationResults.correctNavStyle +
    validationResults.noVisibleCode
) / (validationResults.total * 6) * 100);

console.log(`\n🏆 Quality Score: ${qualityScore}%`);

if (qualityScore >= 90) {
    console.log('   Status: Excellent ⭐⭐⭐');
} else if (qualityScore >= 75) {
    console.log('   Status: Good ⭐⭐');
} else if (qualityScore >= 60) {
    console.log('   Status: Fair ⭐');
} else {
    console.log('   Status: Needs Improvement');
}
