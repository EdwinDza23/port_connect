const fs = require('fs');

const dirs = ['src/pages', 'src/pages/Maintenance'];
for (const d of dirs) {
  const files = fs.readdirSync(d).filter(f => f.endsWith('.jsx'));
  for (const file of files) {
    const fpath = d + '/' + file;
    let content = fs.readFileSync(fpath, 'utf8');

    if (content.includes('gap: 14') && content.includes('flexWrap: "wrap"')) {
       // Add tracking context parameters to elevate the toolbar universally
       let newContent = content.replace(
         /<div style=\{\{\s*display:\s*"flex",\s*gap:\s*14,\s*alignItems:\s*"center",\s*flexWrap:\s*"wrap",\s*justifyContent:\s*"(flex-end|space-between)"\s*\}\}>/g,
         '<div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "$1", position: "relative", zIndex: 50 }}>'
       );
       
       if (newContent !== content) {
         fs.writeFileSync(fpath, newContent);
         console.log("Updated " + fpath);
       }
    }
  }
}
