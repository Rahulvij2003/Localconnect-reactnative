const fs = require('fs');
const path = require('path');
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js')) {
        const content = fs.readFileSync(file, 'utf8');
        if (content.startsWith('\"') && content.trim().endsWith('\"')) {
          console.log('Fixing:', file);
          let fixed = content.trim();
          fixed = fixed.substring(1, fixed.length - 1);
          // Only replace escaped quotes \", but maybe we just replace all \" with "
          // Because in the bad file, valid " became \", and newlines are literal \n? No, the file showed literal newlines.
          fixed = fixed.replace(/\\"/g, '"');
          // Replace escaped backslashes \\ with \ ? Actually let's just do \" -> " for now, as that's the main issue.
          fs.writeFileSync(file, fixed, 'utf8');
        }
      }
    }
  });
  return results;
}
walk('./src');
