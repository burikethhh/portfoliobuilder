const fs = require('fs');
const path = require('path');

const templatesFolder = path.join(__dirname, 'templates-generated');
let totalFixed = 0;
const report = {
  totalTemplates: 0,
  functional: 0,
  hasNavigation: 0,
  hasJavaScript: 0,
  hasBuilderAPI: 0,
  hasCSSVariables: 0,
  issues: []
};

const templates = fs.readdirSync(templatesFolder)
  .filter(file => file.endsWith('.html'));

report.totalTemplates = templates.length;

console.log(`\n🔍 Final Validation of ${templates.length} Templates\n`);
console.log('━'.repeat(60));

templates.forEach(filename => {
  const filePath = path.join(templatesFolder, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  let fixed = false;
  const fileIssues = [];

  // Check 1: Has navigation
  const hasNav = /<nav[^>]*>/.test(content) && /<ul/.test(content);
  if (hasNav) report.hasNavigation++;

  // Check 2: Has JavaScript
  const hasJS = /addEventListener/.test(content);
  if (hasJS) report.hasJavaScript++;

  // Check 3: Has Builder API
  const hasBuilderAPI = /data-content=/.test(content) && /window\.builderAPI/.test(content);
  if (hasBuilderAPI) report.hasBuilderAPI++;

  // Check 4: Has CSS Variables
  let hasCSSVars = /:root\s*{[^}]*--primary/.test(content);
  if (!hasCSSVars) {
    // Add missing CSS variables
    if (content.includes('<style>')) {
      content = content.replace(/(<style>\s*)/, `$1\n :root {
 --primary: {{primaryColor}};
 --secondary: {{secondaryColor}};
 --bg: {{bgColor}};
 --text: {{textColor}};
 --border-radius: 8px;
 }\n`);
      hasCSSVars = true;
      fixed = true;
      fileIssues.push('Added CSS variables');
    }
  }
  if (hasCSSVars) report.hasCSSVariables++;

  // Check 5: Hamburger menu needs JavaScript
  const isHamburger = filename.includes('-hamburger.');
  if (isHamburger) {
    if (!content.includes('menu-toggle')) {
      fileIssues.push('Missing hamburger button');
    }
    if (!content.includes('.menu-toggle') || !content.includes('addEventListener')) {
      fileIssues.push('Missing hamburger JS');
    }
  }

  // Check 6: DOCTYPE and HTML structure
  if (!content.startsWith('<!DOCTYPE html>')) {
    fileIssues.push('Missing DOCTYPE');
  }
  if (!/<\/html>\s*$/.test(content.trim())) {
    fileIssues.push('Missing closing html tag');
  }

  // Check 7: Navigation has links
  const navMatch = content.match(/<nav[^>]*>([\s\S]*?)<\/nav>/);
  if (navMatch) {
    const navContent = navMatch[1];
    const linkCount = (navContent.match(/<a /g) || []).length;
    if (linkCount < 3) {
      fileIssues.push(`Only ${linkCount} nav links`);
    }
  } else {
    fileIssues.push('No complete navigation');
  }

  // Check 8: Has main content sections
  const sectionCount = (content.match(/<section[^>]*id=/g) || []).length;
  if (sectionCount < 3) {
    fileIssues.push(`Only ${sectionCount} sections`);
  }

  // Check 9: Meta tags are not broken
  const hasBrokenMeta = /<meta[^>]*<span/.test(content);
  if (hasBrokenMeta) {
    fileIssues.push('Broken meta tags');
  }

  // Fix: Remove any remaining visible code in attributes
  if (/<[^>]+="[^"]*<span/.test(content)) {
    content = content.replace(/(<[^>]+="[^"]*)<span[^>]*>(.*?)<\/span>([^"]*")/g, '$1$2$3');
    fixed = true;
    fileIssues.push('Fixed visible spans in attributes');
  }

  // Fix: Ensure proper CSS structure
  if (content.includes('undefined') || content.includes('Cannot read property')) {
    fileIssues.push('⚠️ Contains error text');
  }

  // Save if fixed
  if (fixed) {
    fs.writeFileSync(filePath, content, 'utf8');
    totalFixed++;
  }

  // Mark as functional if passes core checks
  if (hasNav && hasJS && hasBuilderAPI && hasCSSVars && fileIssues.length === 0) {
    report.functional++;
  } else if (fileIssues.length > 0) {
    report.issues.push({ filename, issues: fileIssues });
  }
});

// Display Report
console.log('\n📊 VALIDATION REPORT');
console.log('━'.repeat(60));
console.log(`Total Templates:     ${report.totalTemplates}`);
console.log(`Functional:          ${report.functional} (${Math.round(report.functional/report.totalTemplates*100)}%)`);
console.log(`Has Navigation:      ${report.hasNavigation} (${Math.round(report.hasNavigation/report.totalTemplates*100)}%)`);
console.log(`Has JavaScript:      ${report.hasJavaScript} (${Math.round(report.hasJavaScript/report.totalTemplates*100)}%)`);
console.log(`Has Builder API:     ${report.hasBuilderAPI} (${Math.round(report.hasBuilderAPI/report.totalTemplates*100)}%)`);
console.log(`Has CSS Variables:   ${report.hasCSSVariables} (${Math.round(report.hasCSSVariables/report.totalTemplates*100)}%)`);
console.log(`Fixed This Run:      ${totalFixed}`);
console.log('━'.repeat(60));

if (report.issues.length > 0) {
  console.log(`\n⚠️  ${report.issues.length} templates with issues:\n`);
  report.issues.slice(0, 10).forEach(({ filename, issues }) => {
    console.log(`  ${filename}:`);
    issues.forEach(issue => console.log(`    - ${issue}`));
  });
  if (report.issues.length > 10) {
    console.log(`\n  ... and ${report.issues.length - 10} more files`);
  }
} else {
  console.log('\n✅ All templates are FULLY FUNCTIONAL!');
}

console.log('\n✨ Validation Complete!\n');
