const fs = require('fs');
const glob = require('fs').readdirSync;

const dirs = ['src/pages', 'src/pages/Maintenance'];
for (const d of dirs) {
  const files = fs.readdirSync(d).filter(f => f.endsWith('.jsx'));
  for (const file of files) {
    const fpath = d + '/' + file;
    let content = fs.readFileSync(fpath, 'utf8');

    if (content.includes('<ColumnManager')) {
       // Replace the wrapper to remove space-between
       content = content.replace(/justifyContent:\s*"space-between"/g, 'justifyContent: "flex-end"');

       // Add order: -1 and marginRight: "auto" to the SearchBox div
       // We know the pattern is: <div style={{ display: "flex", alignItems: "center", gap: 8 }}>\s*<ColumnManager
       content = content.replace(
         /<div style=\{\{\s*display:\s*"flex",\s*alignItems:\s*"center",\s*gap:\s*8\s*\}\}>(?=\s*<ColumnManager)/g,
         '<div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>'
       );
       
       fs.writeFileSync(fpath, content);
       console.log("Updated " + fpath);
    }
  }
}
