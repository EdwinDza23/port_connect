const fs = require('fs');

const dirs = ['src/pages', 'src/pages/Maintenance'];
for (const d of dirs) {
  const files = fs.readdirSync(d).filter(f => f.endsWith('.jsx'));
  for (const file of files) {
    const fpath = d + '/' + file;
    let content = fs.readFileSync(fpath, 'utf8');

    // 1. Elevate toolbar even more
    let modified = content.replace(
      /zIndex:\s*50/g,
      'zIndex: 100'
    );

    // 2. Add position: relative and zIndex: 1 to the table container to ensure it stays below the toolbar
    // The table container usually looks like: <div style={{ overflowX: "auto", overflowY: "auto" ... }}>
    modified = modified.replace(
      /(<div style=\{\{\s*overflowX:\s*"auto",\s*overflowY:\s*"auto"(?:,\s*[^}]+)*)\s*\}\}>/g,
      (match, p1) => {
        if (!p1.includes('zIndex:')) {
           return p1 + ', position: "relative", zIndex: 1 }}>';
        }
        return match;
      }
    );

    if (modified !== content) {
      fs.writeFileSync(fpath, modified);
      console.log("Improved layering in " + fpath);
    }
  }
}
