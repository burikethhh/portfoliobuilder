const fs = require('fs');
const path = require('path');

const templatesFolder = path.join(__dirname, 'templates-generated');
let fixedCount = 0;

const templates = fs.readdirSync(templatesFolder)
  .filter(file => file.endsWith('.html'));

console.log(`\nFixing brace mismatches in ${templates.length} templates...\n`);

templates.forEach(filename => {
  const filePath = path.join(templatesFolder, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Extract style section
  const styleMatch = content.match(/(<style>)([\s\S]*?)(<\/style>)/);
  if (!styleMatch) return;

  let css = styleMatch[2];
  const beforeStyle = styleMatch[1];
  const afterStyle = styleMatch[3];
  const beforeCSS = content.substring(0, content.indexOf(beforeStyle));
  const afterCSS = content.substring(content.indexOf(afterStyle) + afterStyle.length);

  // Count braces
  let openBraces = (css.match(/{/g) || []).length;
  let closeBraces = (css.match(/}/g) || []).length;

  if (openBraces === closeBraces) return; // Already balanced

  const diff = openBraces - closeBraces;
  
  if (diff > 0) {
    // More opening braces - add closing braces before </style>
    css = css.trimEnd() + '\n' + '}'.repeat(diff);
  } else if (diff < 0) {
    // More closing braces - remove extra from end
    for (let i = 0; i < Math.abs(diff); i++) {
      const lastBrace = css.lastIndexOf('}');
      if (lastBrace !== -1) {
        css = css.substring(0, lastBrace) + css.substring(lastBrace + 1);
      }
    }
  }

  // Rebuild content
  content = beforeCSS + beforeStyle + css + afterStyle + afterCSS;

  // Verify fix
  const newOpenBraces = (css.match(/{/g) || []).length;
  const newCloseBraces = (css.match(/}/g) || []).length;

  if (newOpenBraces === newCloseBraces) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`✅ ${filename}: Fixed (${diff > 0 ? `+${diff}` : diff} braces)`);
  } else {
    console.log(`⚠️  ${filename}: Still mismatched (${newOpenBraces} open, ${newCloseBraces} close)`);
  }
});

console.log(`\n✅ Fixed ${fixedCount}/${templates.length} templates\n`);
