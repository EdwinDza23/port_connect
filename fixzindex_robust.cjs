const fs = require('fs');

const dirs = ['src/pages', 'src/pages/Maintenance'];
for (const d of dirs) {
  const files = fs.readdirSync(d).filter(f => f.endsWith('.jsx'));
  for (const file of files) {
    const fpath = d + '/' + file;
    let content = fs.readFileSync(fpath, 'utf8');

    // Make sure toolbar has relative positioning and high Z-index
    // We can rely on <ColumnManager  being inside it.
    // The parent of the `<div style={{... order: -1}}>` is the toolbar.
    // We'll just replace ANY `gap: 14` div that matches flexWrap: "wrap" with the properties appended.
    let newContent = content.replace(
         /(<div style=\{\{\s*display:\s*"flex"(?:,\s*(?:gap:\s*\d+|flexDirection:\s*"[^"]+"|alignItems:\s*"[^"]+"|flexWrap:\s*"[^"]+"|justifyContent:\s*"[^"]+"))*\s*\}\})(?=\s*>\s*<div)/g,
         (match) => {
            // If it doesn't already have zIndex: 50, add it
            if(!match.includes('zIndex:') && match.includes('flexWrap: "wrap"')) {
                return match.replace(/\s*\}\}/, ', position: "relative", zIndex: 50 }}');
            }
            return match;
         }
    );
    
    if (newContent !== content) {
      fs.writeFileSync(fpath, newContent);
      console.log("Updated " + fpath);
    }
  }
}
