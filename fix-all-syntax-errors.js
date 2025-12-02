const fs = require('fs');
const path = require('path');

const templatesFolder = path.join(__dirname, 'templates-generated');
let fixedCount = 0;

const templates = fs.readdirSync(templatesFolder).filter(f => f.endsWith('.html'));

console.log(`\n🔧 Fixing CSS/JS syntax errors in ${templates.length} templates...\n`);

templates.forEach(filename => {
  const filePath = path.join(templatesFolder, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  let hasChanges = false;

  // Fix 1: rgba with misplaced decimals - 0.)8) -> 0.8)
  const rgbaFixes = [
    [/rgba\(0, 0, 0, 0\.\)8\)/g, 'rgba(0, 0, 0, 0.8)'],
    [/rgba\(255,255,255,0\.\)1\)/g, 'rgba(255,255,255,0.1)'],
    [/rgba\(255,255,255,0\.0\)5\)/g, 'rgba(255,255,255,0.05)'],
    [/rgba\(255, 255, 255, 0\.\)1\)/g, 'rgba(255, 255, 255, 0.1)'],
    [/rgba\(255, 255, 255, 0\.\)2\)/g, 'rgba(255, 255, 255, 0.2)'],
    [/rgba\(255, 255, 255, 0\.\)3\)/g, 'rgba(255, 255, 255, 0.3)'],
    [/rgba\(255, 255, 255, 0\.\)4\)/g, 'rgba(255, 255, 255, 0.4)'],
    [/rgba\(0, 0, 0, 0\.\)3\)/g, 'rgba(0, 0, 0, 0.3)'],
    [/rgba\(0, 0, 0, 0\.\)4\)/g, 'rgba(0, 0, 0, 0.4)'],
    [/rgba\(0, 0, 0, 0\.\)5\)/g, 'rgba(0, 0, 0, 0.5)'],
    [/rgba\(0,0,0,0\.\)3\)/g, 'rgba(0,0,0,0.3)'],
    [/rgba\(0,0,0,0\.\)5\)/g, 'rgba(0,0,0,0.5)'],
    [/rgba\(0,0,0,0\.9\)5\)/g, 'rgba(0,0,0,0.95)'],
    [/rgba\(128, 128, 128, 0\.1\)5\)/g, 'rgba(128, 128, 128, 0.15)'],
    [/rgba\(99, 102, 241, 0\.\)1\)/g, 'rgba(99, 102, 241, 0.1)'],
    [/rgba\(255,255,255,0\.\)2\)/g, 'rgba(255,255,255,0.2)'],
  ];

  rgbaFixes.forEach(([pattern, replacement]) => {
    if (content.match(pattern)) {
      content = content.replace(pattern, replacement);
      hasChanges = true;
    }
  });

  // Fix 2: Missing semicolons before closing brace
  content = content.replace(/(\s+transform: scale\(0\.98\))\s*}/g, '$1;\n }');
  
  // Fix 3: Missing closing parenthesis in color values
  content = content.replace(/color: var\(--primary, #6366f1\s*;/g, 'color: var(--primary, #6366f1);');
  
  // Fix 4: Missing closing parenthesis in grid-template-columns
  content = content.replace(/grid-template-columns: repeat\(2, 1fr\s*;\s*}/g, 'grid-template-columns: repeat(2, 1fr); }');
  
  // Fix 5: Misplaced semicolons in JS
  content = content.replace(/,\s*;\s*behavior:/g, ',\n                 behavior:');
  content = content.replace(/\s*;\s*}\);/g, '\n             });');
  content = content.replace(/{ passive: true\s*;\s*}\)/g, '{ passive: true })');
  content = content.replace(/{ threshold: 0\.1\s*;\s*}\)/g, '{ threshold: 0.1 })');
  content = content.replace(/{ threshold: 0\.5\s*;\s*}\)/g, '{ threshold: 0.5 })');
  content = content.replace(/{ type: 'builder-ready'\s*;\s*},/g, "{ type: 'builder-ready' },");
  
  // Fix 6: Missing semicolons in template literals
  content = content.replace(/(`[^`]+`)\s*\n\s*}\);/g, '$1;\n         });');
  content = content.replace(/(`[^`]+`)\s*\n\s*}\)/g, '$1;\n             })');
  
  // Fix 7: Complex gradient fixes
  content = content.replace(/linear-gradient\(135deg, rgba\(255,255,255,0\.\)1\), rgba\(255,255,255,0\.0\)5\)\)/g, 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))');
  content = content.replace(/linear-gradient\(135deg, rgba\(255,255,255,0\.\)2\), rgba\(255,255,255,0\.\)1\)\)/g, 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))');
  content = content.replace(/linear-gradient\(90deg, transparent, rgba\(255,255,255,0\.\)1\), transparent\)/g, 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)');
  
  // Fix 8: Line breaks in CSS that should have semicolons
  content = content.replace(/transition: right 0\.4s cubic-bezier\(0\.4, 0, 0\.2, 1\)\s*box-shadow/g, 'transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n     box-shadow');
  content = content.replace(/border-bottom: 1px solid rgba\([0-9, .]+\)\s*text-align/g, (match) => {
    return match.replace(/\)\s*text/, ');\n     text');
  });
  content = content.replace(/background: rgba\([0-9, .]+\)\s*color:/g, (match) => {
    return match.replace(/\)\s*color/, ');\n     color');
  });

  // Fix 9: Fix missing closing braces in media queries
  const openBraces = (content.match(/{/g) || []).length;
  const closeBraces = (content.match(/}/g) || []).length;
  
  if (openBraces > closeBraces) {
    // Add missing closing braces before </style>
    const styleEndIndex = content.lastIndexOf('</style>');
    if (styleEndIndex > 0) {
      const diff = openBraces - closeBraces;
      content = content.substring(0, styleEndIndex) + '\n' + '}'.repeat(diff) + '\n' + content.substring(styleEndIndex);
      hasChanges = true;
    }
  } else if (closeBraces > openBraces) {
    // Remove extra closing braces
    const diff = closeBraces - openBraces;
    for (let i = 0; i < diff; i++) {
      const lastBraceIndex = content.lastIndexOf('}', content.lastIndexOf('</style>'));
      if (lastBraceIndex > 0) {
        content = content.substring(0, lastBraceIndex) + content.substring(lastBraceIndex + 1);
        hasChanges = true;
      }
    }
  }

  if (hasChanges) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`✅ Fixed: ${filename}`);
  }
});

console.log(`\n✨ Completed! Fixed ${fixedCount}/${templates.length} templates\n`);
