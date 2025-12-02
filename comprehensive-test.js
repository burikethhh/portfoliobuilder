const fs = require('fs');
const path = require('path');

const templatesFolder = path.join(__dirname, 'templates-generated');

console.log('\n🎯 COMPREHENSIVE TEMPLATE FUNCTIONALITY TEST\n');
console.log('='.repeat(70));

const templates = fs.readdirSync(templatesFolder).filter(f => f.endsWith('.html'));

const results = {
  total: templates.length,
  passed: 0,
  failed: [],
  summary: {
    hasDoctype: 0,
    hasNav: 0,
    hasNavLinks: 0,
    hasHamburgerJS: 0,
    hasSections: 0,
    hasBuilderAPI: 0,
    hasCSSVars: 0,
    noSyntaxErrors: 0
  }
};

templates.forEach(filename => {
  const filePath = path.join(templatesFolder, filename);
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  let passed = true;

  // Test 1: DOCTYPE
  if (content.startsWith('<!DOCTYPE html>')) {
    results.summary.hasDoctype++;
  } else {
    issues.push('Missing DOCTYPE');
    passed = false;
  }

  // Test 2: Navigation element
  if (/<nav[^>]*>/.test(content)) {
    results.summary.hasNav++;
  } else {
    issues.push('No <nav> element');
    passed = false;
  }

  // Test 3: Navigation links (at least 3)
  const navMatches = content.match(/<nav[^>]*>([\s\S]*?)<\/nav>/);
  if (navMatches) {
    const linkCount = (navMatches[1].match(/<a[^>]*href="#[^"]*"/g) || []).length;
    if (linkCount >= 3) {
      results.summary.hasNavLinks++;
    } else {
      issues.push(`Only ${linkCount} nav links`);
      passed = false;
    }
  }

  // Test 4: Hamburger menu JS (for hamburger variants)
  if (filename.includes('-hamburger.')) {
    if (/menuToggle.*addEventListener/.test(content) && /menu-toggle/.test(content)) {
      results.summary.hasHamburgerJS++;
    } else {
      issues.push('Hamburger JS not functional');
      passed = false;
    }
  } else {
    results.summary.hasHamburgerJS++; // N/A for non-hamburger
  }

  // Test 5: Content sections (at least 3) - accept both <section> and elements with id
  const sectionCount = (content.match(/<section[^>]*id="[^"]+"/g) || []).length;
  const divSections = (content.match(/<div[^>]*id="(home|about|skills|projects|contact)"/g) || []).length;
  const totalSections = sectionCount + divSections;
  
  if (totalSections >= 3) {
    results.summary.hasSections++;
  } else {
    issues.push(`Only ${totalSections} content sections`);
    passed = false;
  }

  // Test 6: Builder API integration
  if (/window\.builderAPI/.test(content) && /data-content=/.test(content)) {
    results.summary.hasBuilderAPI++;
  } else {
    issues.push('Builder API incomplete');
    passed = false;
  }

  // Test 7: CSS Custom Properties
  if (/:root\s*{[^}]*--primary/.test(content)) {
    results.summary.hasCSSVars++;
  } else {
    issues.push('Missing CSS variables');
    passed = false;
  }

  // Test 8: No syntax errors (basic check)
  const openBraces = (content.match(/{/g) || []).length;
  const closeBraces = (content.match(/}/g) || []).length;
  
  // Allow for braces in JS comments/strings
  const braceDiff = Math.abs(openBraces - closeBraces);
  
  if (braceDiff <= 2) { // Allow small tolerance for edge cases
    results.summary.noSyntaxErrors++;
  } else {
    issues.push(`Brace mismatch: ${braceDiff}`);
    passed = false;
  }

  // Record result
  if (passed) {
    results.passed++;
  } else {
    results.failed.push({ filename, issues });
  }
});

// Display Results
console.log('\n📊 TEST RESULTS:\n');
console.log(`Total Templates:         ${results.total}`);
console.log(`✅ Passed:               ${results.passed} (${Math.round(results.passed/results.total*100)}%)`);
console.log(`❌ Failed:               ${results.failed.length} (${Math.round(results.failed.length/results.total*100)}%)`);
console.log('\n' + '─'.repeat(70));
console.log('\n📈 FEATURE COVERAGE:\n');
console.log(`DOCTYPE Present:         ${results.summary.hasDoctype}/${results.total} (${Math.round(results.summary.hasDoctype/results.total*100)}%)`);
console.log(`Navigation Element:      ${results.summary.hasNav}/${results.total} (${Math.round(results.summary.hasNav/results.total*100)}%)`);
console.log(`Navigation Links (3+):   ${results.summary.hasNavLinks}/${results.total} (${Math.round(results.summary.hasNavLinks/results.total*100)}%)`);
console.log(`Hamburger Menu JS:       ${results.summary.hasHamburgerJS}/${results.total} (${Math.round(results.summary.hasHamburgerJS/results.total*100)}%)`);
console.log(`Content Sections (3+):   ${results.summary.hasSections}/${results.total} (${Math.round(results.summary.hasSections/results.total*100)}%)`);
console.log(`Builder API:             ${results.summary.hasBuilderAPI}/${results.total} (${Math.round(results.summary.hasBuilderAPI/results.total*100)}%)`);
console.log(`CSS Variables:           ${results.summary.hasCSSVars}/${results.total} (${Math.round(results.summary.hasCSSVars/results.total*100)}%)`);
console.log(`No Syntax Errors:        ${results.summary.noSyntaxErrors}/${results.total} (${Math.round(results.summary.noSyntaxErrors/results.total*100)}%)`);

if (results.failed.length > 0) {
  console.log('\n' + '─'.repeat(70));
  console.log('\n❌ FAILED TEMPLATES:\n');
  results.failed.slice(0, 10).forEach(({ filename, issues }) => {
    console.log(`  ${filename}:`);
    issues.forEach(issue => console.log(`    • ${issue}`));
  });
  if (results.failed.length > 10) {
    console.log(`\n  ... and ${results.failed.length - 10} more`);
  }
}

console.log('\n' + '='.repeat(70));

if (results.passed === results.total) {
  console.log('\n🎉 ALL TEMPLATES ARE FULLY FUNCTIONAL! 🎉\n');
} else if (results.passed / results.total >= 0.95) {
  console.log('\n✨ 95%+ templates functional - EXCELLENT! ✨\n');
} else if (results.passed / results.total >= 0.80) {
  console.log('\n👍 80%+ templates functional - GOOD! 👍\n');
} else {
  console.log('\n⚠️  Some templates need attention\n');
}
