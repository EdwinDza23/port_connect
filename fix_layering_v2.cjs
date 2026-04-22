const fs = require('fs');

const dirs = ['src/pages', 'src/pages/Maintenance'];
for (const d of dirs) {
  const files = fs.readdirSync(d).filter(f => f.endsWith('.jsx'));
  for (const file of files) {
    const fpath = d + '/' + file;
    let content = fs.readFileSync(fpath, 'utf8');

    // Ensure toolbar has high z-index
    let modified = content.replace(
      /justifyContent:\s*"(?:flex-end|space-between)"\s*\}\}/g,
      (match) => {
         if (!match.includes('zIndex:')) {
           return match.replace('\}\}', ', position: "relative", zIndex: 100 \}\}');
         }
         return match.replace(/zIndex:\s*\d+/, 'zIndex: 100');
      }
    );

    // Ensure table container has low z-index but is a stacking context
    modified = modified.replace(
      /style=\{\{\s*overflowX:\s*"auto"/g,
      'style={{ position: "relative", zIndex: 1, overflowX: "auto"'
    );

    if (modified !== content) {
      fs.writeFileSync(fpath, modified);
      console.log("Fixed layering in " + fpath);
    }
  }
}
