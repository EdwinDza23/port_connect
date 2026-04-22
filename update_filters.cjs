const fs = require('fs');

const rf = (file, search, replace) => {
  if(fs.existsSync(file)) {
    let raw = fs.readFileSync(file, 'utf8');
    let mod = raw.replace(search, replace);
    fs.writeFileSync(file, mod);
    console.log(`Updated ${file}`);
  }
}

// 1. VesselsPage (Assuming they meant Vessel List since "Type" is a vessel attribute)
// Let's add Type dropdown to VesselsPage.jsx just in case.
rf('src/pages/VesselsPage.jsx', 
  /<div>\s*<FilterBar options=\{\["All", "Active", "Due Soon", "Overdue"\]\} active=\{fil\} onChange=\{setFil\} counts=\{counts\} \/>\s*<\/div>/, 
  `<div>
            <FilterBar options={["All", "Active", "Due Soon", "Overdue"]} active={fil} onChange={setFil} counts={counts} />
          </div>
          <div style={{ marginLeft: 16 }}>
            <DropFilter label="Type" value={cat} options={["All", "Bulk carrier", "Oil tanker", "Other cargo ship"]} onChange={setCat} C={C} />
          </div>`
);
// Make sure DropFilter is imported
rf('src/pages/VesselsPage.jsx', /import \{ Table, Th, Td, TR, FilterBar, SearchBox \} from "\.\.\/components\/ui\/Table";/, `import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../components/ui/Table";`);

// 2. InspectionPage: No filter
rf('src/pages/InspectionPage.jsx', 
  /<div style=\{\{ display: "flex", alignItems: "center", gap: 14 \}\}>\s*<FilterBar options=\{types\} active=\{filterType\} onChange=\{setFilterType\} \/>\s*<\/div>\s*<div style=\{\{ display: "flex", alignItems: "center", gap: 8 \}\}>/,
  `<div style={{ display: "flex", alignItems: "center", gap: 8 }}>`
);

// 3. DeficiencyDetails (DeficiencyPage.jsx): Inspection Type dropdown
rf('src/pages/DeficiencyPage.jsx', 
   /<FilterBar options=\{\["All", "Open", "Closed"\]\} active=\{fil\} onChange=\{setFil\} counts=\{counts\} \/>/,
   `<DropFilter label="Inspection Type" options={["All", "PSC", "Flag State", "Safety"]} value={fil} onChange={setFil} C={C} />`
);
rf('src/pages/DeficiencyPage.jsx', /import \{ Table, Th, Td, TR, FilterBar, SearchBox \} from "\.\.\/components\/ui\/Table";/, `import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../components/ui/Table";`);

// 4. AuditPage: No filter
rf('src/pages/AuditPage.jsx',
   /<DropFilter label="Type"[^>]*\/>\s*<DropFilter label="Region"[^>]*\/>/g,
   ``
);

// 5. FindingsPage: Chips: Def, FAI, MF, MNC, NC, SD
rf('src/pages/FindingsPage.jsx',
   /<FilterBar options=\{\["All", "Open", "Plan Accepted", "Downgraded"\]\}/,
   `<FilterBar options={["All", "Def", "FAI", "MF", "MNC", "NC", "SD"]}`
);

// 6. CertificatesPage: Chips: ISS, REI, EXT, END
rf('src/pages/CertificatesPage.jsx',
   /<FilterBar options=\{\["All","Valid","Due Soon","Expired"\]\}/,
   `<FilterBar options={["All", "ISS", "REI", "EXT", "END"]}`
);

// 7. StatutoryPage (RMI Documents): No filters
rf('src/pages/StatutoryPage.jsx',
   /<div style=\{\{ display: "flex", alignItems: "center", gap: 14 \}\}>\s*<FilterBar options=\{\["All", "Valid", "Due Soon", "Expired"\]\} active=\{fil\} onChange=\{setFil\} counts=\{counts\} \/>\s*<\/div>\s*<div style=\{\{ display: "flex", alignItems: "center", gap: 8 \}\}>/g,
   `<div style={{ display: "flex", alignItems: "center", gap: 8 }}>`
);

// 8. RequestsPage (List of request): Survey type and status dropdown
rf('src/pages/RequestsPage.jsx',
   /<FilterBar options=\{\["All", "Pending Approval", "Pending Cost Approval", "Approved"\]\} active=\{fil\} onChange=\{setFil\} counts=\{counts\} \/>/,
   `<DropFilter label="Survey Type" options={["All", "Initial", "Annual", "Renewal"]} value={fil} onChange={setFil} C={C} />
             <DropFilter label="Status" options={["All", "Pending Approval", "Approved"]} value={cat} onChange={setCat} C={C} />`
);
rf('src/pages/RequestsPage.jsx', /import \{ Table, Th, Td, TR, FilterBar, SearchBox \} from "\.\.\/components\/ui\/Table";/, `import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../components/ui/Table";`);

// 9. InternalUsersPage (User list): Role dropdown
rf('src/pages/Maintenance/InternalUsersPage.jsx',
   /<FilterBar options=\{\["All", "Active", "Inactive"\]\} active=\{fil\} onChange=\{setFil\} counts=\{counts\} \/>/,
   `<DropFilter label="Role" options={["All", "Admin", "Inspector", "Manager"]} value={fil} onChange={setFil} C={C} />`
);
rf('src/pages/Maintenance/InternalUsersPage.jsx', /import \{ Table, Th, Td, TR, FilterBar, SearchBox \} from "\.\.\/\.\.\/components\/ui\/Table";/, `import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../../components/ui/Table";`);
