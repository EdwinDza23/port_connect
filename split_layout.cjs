const fs = require('fs');

const files = [
  'src/pages/StatutoryPage.jsx',
  'src/pages/ScheduleListPage.jsx',
  'src/pages/RequestsPage.jsx',
  'src/pages/MaintenancePage.jsx',
  'src/pages/Maintenance/BlockedIpsPage.jsx',
  'src/pages/Maintenance/ClientAdminsPage.jsx',
  'src/pages/Maintenance/InternalUsersPage.jsx',
  'src/pages/InspectionPage.jsx',
  'src/pages/FindingsPage.jsx',
  'src/pages/DeficiencyPage.jsx',
  'src/pages/CompanyPage.jsx',
  'src/pages/CertificatesPage.jsx',
  'src/pages/AuditPage.jsx'
];

for(const file of files) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  
  content = content.replace(/<Card style=\{\{ padding: 0, overflow: "hidden" \}\}>/g, '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>');
  
  content = content.replace(/padding: "18px 20px",\s*/g, '');
  content = content.replace(/,\s*borderBottom:\s*`1px solid \$\{C\.b1\}`/g, '');
  
  // Also remove from BlockedIpsPage etc where it might differ slightly
  content = content.replace(/padding: "16px 20px",\s*/g, '');
  
  content = content.replace(/<div style=\{\{\s*overflowX: "auto",\s*overflowY: "auto",\s*maxHeight:\s*"calc\(100vh - 200px\)"\s*\}\}>/g, 
    '<div style={{ overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 200px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>'
  );
  
  content = content.replace(/<\/Card>\s*<\/Page>/g, '</div>\n    </Page>');

  fs.writeFileSync(file, content);
  console.log('Updated ' + file);
}
