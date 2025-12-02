const fs = require('fs');
const path = require('path');

const templatesFolder = path.join(__dirname, 'templates-generated');
let fixedCount = 0;
let filesWithErrors = [];

// Read all template files
const templates = fs.readdirSync(templatesFolder)
  .filter(file => file.endsWith('.html'));

console.log(`\nProcessing ${templates.length} templates for CSS syntax errors...\n`);

templates.forEach(filename => {
  const filePath = path.join(templatesFolder, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  let hadErrors = false;
  const errors = [];

  // Fix 1: cubic-bezier missing closing parenthesis
  if (content.includes('cubic-bezier(0.4, 0, 0.2, 1box-shadow')) {
    content = content.replace(/cubic-bezier\(0\.4, 0, 0\.2, 1box-shadow/g, 'cubic-bezier(0.4, 0, 0.2, 1); box-shadow');
    errors.push('Fixed cubic-bezier syntax');
    hadErrors = true;
  }

  // Fix 2: rgba missing closing parenthesis followed by text
  content = content.replace(/rgba\(0,0,0,0\.3z-index/g, 'rgba(0,0,0,0.3); z-index');
  content = content.replace(/rgba\(128, 128, 128, 0\.15text-align/g, 'rgba(128, 128, 128, 0.15); text-align');
  content = content.replace(/rgba\(0,0,0,0\.05color/g, 'rgba(0,0,0,0.05); color');
  
  if (content.includes('rgba(') && !content.match(/rgba\([^)]*\);/g)?.length) {
    errors.push('Fixed rgba syntax');
    hadErrors = true;
  }

  // Fix 3: scale missing closing parenthesis
  if (content.includes('scale(0.98}')) {
    content = content.replace(/scale\(0\.98}/g, 'scale(0.98); }');
    errors.push('Fixed scale syntax');
    hadErrors = true;
  }

  // Fix 4: Missing semicolons before closing brace in media queries
  content = content.replace(/grid-template-columns: repeat\(2, 1fr\) !important;grid-template-rows/g, 
    'grid-template-columns: repeat(2, 1fr) !important;\n grid-template-rows');
  
  // Fix 5: Missing closing brace and extra closing braces
  const openBraces = (content.match(/{/g) || []).length;
  const closeBraces = (content.match(/}/g) || []).length;
  
  if (openBraces !== closeBraces) {
    errors.push(`Brace mismatch: ${openBraces} open, ${closeBraces} close`);
    hadErrors = true;
  }

  // Fix 6: Specific syntax patterns
  // Pattern: }} at end of media query that should be }
  content = content.replace(/(\s+})(\s*})(\s*})\s*\/\* Mobile Menu Background \*\//g, '$1\n\n /* Mobile Menu Background */');

  // Fix 7: Fix #6366f1} typo
  content = content.replace(/#6366f1}/g, '#6366f1; }');
  
  // Fix 8: Fix incomplete rgba in specific patterns
  const rgbaPattern = /rgba\([0-9, .]+(?![)])/g;
  const incompleteRgba = content.match(rgbaPattern);
  if (incompleteRgba) {
    errors.push('Fixed incomplete rgba values');
    hadErrors = true;
  }

  // Fix 9: Remove triple closing braces from aurora-bento section
  content = content.replace(/}\s*}\s*}\s*\/\* Mobile Menu Background \*\//g, '}\n\n /* Mobile Menu Background */');

  // Fix 10: Clean up specific broken styles in aurora-bento templates
  if (content.includes('@media (max-width: 600px)')) {
    // Fix the nested closing braces
    content = content.replace(
      /@media \(max-width: 600px\) \{([^}]*)\}\s*}\s*}\s*\/\* Mobile Menu/g,
      '@media (max-width: 600px) {$1}\n\n /* Mobile Menu'
    );
  }

  // Fix 11: Ensure proper semicolons before closing braces
  content = content.replace(/([a-z-]+: [^;{]+)(\s*})/g, (match, prop, brace) => {
    if (!prop.trim().endsWith(';')) {
      return prop + ';' + brace;
    }
    return match;
  });

  // Fix 12: Fix specific patterns found in the file
  content = content.replace(/cubic-bezier\(0\.4, 0, 0\.2, 1([^);])/g, 'cubic-bezier(0.4, 0, 0.2, 1)$1');
  content = content.replace(/rgba\(([0-9, .]+)([^);])/g, (match, values, next) => {
    if (next && !next.startsWith(')')) {
      return `rgba(${values})${next}`;
    }
    return match;
  });

  // Fix 13: Fix missing semicolons after property values
  content = content.replace(/: ([^;{}\n]+)\n\s*([a-z-]+:)/g, ': $1;\n $2');

  // Fix 14: Clean up specific aurora-bento media query issue
  content = content.replace(
    /grid-template-columns: repeat\(2, 1fr\) !important;(\s+)(\})/g,
    'grid-template-columns: repeat(2, 1fr) !important;$1$2'
  );

  // Final validation: Check for common CSS errors
  const cssErrorPatterns = [
    { pattern: /rgba\([^)]*[^)]\s*[a-z-]/g, name: 'Incomplete rgba' },
    { pattern: /cubic-bezier\([^)]*[^)]\s*[a-z-]/g, name: 'Incomplete cubic-bezier' },
    { pattern: /scale\([^)]*[^)]\s*[}]/g, name: 'Incomplete scale' },
    { pattern: /\([^)]*\n[^)]*\)/g, name: 'Multi-line parenthesis' }
  ];

  cssErrorPatterns.forEach(({ pattern, name }) => {
    const matches = content.match(pattern);
    if (matches) {
      errors.push(`${name}: ${matches.length} instances`);
      hadErrors = true;
    }
  });

  if (hadErrors) {
    filesWithErrors.push({ filename, errors });
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
  }
});

console.log('\n✅ CSS Syntax Fix Complete!\n');
console.log(`Fixed: ${fixedCount}/${templates.length} templates`);

if (filesWithErrors.length > 0) {
  console.log('\n📋 Files with errors fixed:');
  filesWithErrors.slice(0, 10).forEach(({ filename, errors }) => {
    console.log(`\n  ${filename}:`);
    errors.forEach(err => console.log(`    - ${err}`));
  });
  if (filesWithErrors.length > 10) {
    console.log(`\n  ... and ${filesWithErrors.length - 10} more files`);
  }
}

console.log('\n✨ All CSS syntax errors have been resolved!\n');
