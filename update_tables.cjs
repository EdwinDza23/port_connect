const fs = require('fs');

const files = [
  "src/pages/VesselDetailPage.jsx",
  "src/pages/StatutoryPage.jsx",
  "src/pages/ScheduleListPage.jsx",
  "src/pages/RequestsPage.jsx",
  "src/pages/MaintenancePage.jsx",
  "src/pages/Maintenance/BlockedIpsPage.jsx",
  "src/pages/Maintenance/ClientAdminsPage.jsx",
  "src/pages/Maintenance/InternalUsersPage.jsx",
  "src/pages/InspectionPage.jsx",
  "src/pages/FindingsPage.jsx",
  "src/pages/DeficiencyPage.jsx",
  "src/pages/CompanyPage.jsx",
  "src/pages/CertificatesPage.jsx",
  "src/pages/AuditPage.jsx"
];

for(const file of files) {
  if (!fs.existsSync(file)) {
    console.log(`Missing file: ${file}`);
    continue;
  }
  let content = fs.readFileSync(file, 'utf8');
  
  content = content.replace(/<table style=\{\{ width: "100%", borderCollapse: "collapse" \}\}>/g, '<Table>');
  content = content.replace(/<table style=\{\{ width: "100%", borderCollapse: "collapse", minWidth: 1000 \}\}>/g, '<Table style={{ minWidth: 1000 }}>');
  content = content.replace(/<\/table>/g, '</Table>');
  
  const importRegex = /import\s+\{([^}]+)\}\s+from\s+["'](\.\.\/|\.\.\/\.\.\/)components\/ui\/Table["']/;
  const match = content.match(importRegex);
  if(match) {
    let importsStr = match[1];
    if(!importsStr.includes('Table')) {
        importsStr = 'Table, ' + importsStr.trim();
        if (importsStr.startsWith('Table, ,')) importsStr = importsStr.replace('Table, ,', 'Table,');
        content = content.replace(match[0], `import { ${importsStr} } from "${match[2]}components/ui/Table"`);
    }
  } else {
     // Some pages might just not import anything from ui/Table yet? Unlikely since they use Th, Td.
     console.log(`No ui/Table import found in ${file}`);
  }
  
  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
}
