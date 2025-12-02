const fs = require('fs');
const path = require('path');

const templatesFolder = path.join(__dirname, 'templates-generated');
const templates = fs.readdirSync(templatesFolder).filter(f => f.endsWith('.html'));

console.log(`\n🔧 Fixing ${templates.length} templates individually...\n`);

let fixedCount = 0;

templates.forEach((filename, index) => {
  const filePath = path.join(templatesFolder, filename);
  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;

  // Fix all rgba decimal syntax errors: 0.)8) -> 0.8)
  content = content.replace(/rgba\(0,\s*0,\s*0,\s*0\.\)8\)/g, 'rgba(0, 0, 0, 0.8)');
  content = content.replace(/rgba\(0,\s*0,\s*0,\s*0\.\)5\)/g, 'rgba(0, 0, 0, 0.5)');
  content = content.replace(/rgba\(0,\s*0,\s*0,\s*0\.\)3\)/g, 'rgba(0, 0, 0, 0.3)');
  content = content.replace(/rgba\(0,\s*0,\s*0,\s*0\.\)4\)/g, 'rgba(0, 0, 0, 0.4)');
  content = content.replace(/rgba\(0,\s*0,\s*0,\s*0\.9\)5\)/g, 'rgba(0, 0, 0, 0.95)');
  
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.\)1\)/g, 'rgba(255, 255, 255, 0.1)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.\)2\)/g, 'rgba(255, 255, 255, 0.2)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.\)3\)/g, 'rgba(255, 255, 255, 0.3)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.\)4\)/g, 'rgba(255, 255, 255, 0.4)');
  content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.0\)5\)/g, 'rgba(255, 255, 255, 0.05)');
  
  content = content.replace(/rgba\(128,\s*128,\s*128,\s*0\.1\)5\)/g, 'rgba(128, 128, 128, 0.15)');
  content = content.replace(/rgba\(99,\s*102,\s*241,\s*0\.\)1\)/g, 'rgba(99, 102, 241, 0.1)');

  // Fix missing semicolons before next property
  content = content.replace(/cubic-bezier\(0\.4,\s*0,\s*0\.2,\s*1\)\s+box-shadow/g, 'cubic-bezier(0.4, 0, 0.2, 1);\n     box-shadow');
  content = content.replace(/rgba\([0-9, .]+\)\s+text-align/g, (match) => match.replace(/\)\s+text/, ');\n     text'));
  content = content.replace(/rgba\([0-9, .]+\)\s+color:/g, (match) => match.replace(/\)\s+color/, ');\n     color'));
  content = content.replace(/rgba\([0-9, .]+\)\s+z-index/g, (match) => match.replace(/\)\s+z/, ');\n     z'));
  
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    fixedCount++;
    console.log(`✅ ${index + 1}/${templates.length} Fixed: ${filename}`);
  } else {
    console.log(`✓  ${index + 1}/${templates.length} Clean: ${filename}`);
  }
});

console.log(`\n✨ Complete! Fixed ${fixedCount}/${templates.length} templates\n`);
