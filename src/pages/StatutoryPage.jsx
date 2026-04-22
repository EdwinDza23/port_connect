import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import { STATUTORY_DOCS } from "../data/mockData";
import { Card, Btn, Page, PageHeader } from "../components/ui/primitives";
import { Table, Th, Td, TR, SearchBox } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";

const COLUMNS = [
  { key: "on", label: "ON", fixed: true },
  { key: "vessel", label: "Vessel Name", defaultVisible: true },
  { key: "type", label: "Type - Sub Type", defaultVisible: true },
  { key: "reviewDate", label: "Review Date", defaultVisible: true },
  { key: "approvalDate", label: "Approval Date", defaultVisible: true },
  { key: "location", label: "Location", defaultVisible: true },
  { key: "soc", label: "SOC/Exemption", defaultVisible: true },
  { key: "action", label: "Download", fixed: true },
];

function Cell({ colKey, d, C }) {
  switch (colKey) {
    case "on": return <Td style={{ color: C.t3, fontSize: 11.5 }}>{d.on}</Td>;
    case "vessel": return <Td style={{ fontWeight: 600, color: C.t1 }}>{d.vessel}</Td>;
    case "type": return <Td style={{ fontWeight: 500 }}>{d.type}</Td>;
    case "reviewDate": return <Td style={{ color: C.t3, fontSize: 12 }}>{d.reviewDate}</Td>;
    case "approvalDate": return <Td style={{ color: C.t3, fontSize: 12 }}>{d.approvalDate}</Td>;
    case "location": return <Td style={{ fontSize: 12 }}>{d.location}</Td>;
    case "soc": return <Td style={{ color: C.t3 }}>{d.soc}</Td>;
    case "action": return <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>;
    default: return null;
  }
}

export default function StatutoryPage({ setTbActions }) {
  const { C } = useTheme();
  const [srch, setSrch] = useState("");
  const [cat, setCat] = useState("Vessel");

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("statutory_columns", COLUMNS);

  useEffect(() => {
    setTbActions(null);
  }, [setTbActions]);

  const list = STATUTORY_DOCS.filter(d =>
    d.vessel.toLowerCase().includes(srch.toLowerCase()) ||
    d.type.toLowerCase().includes(srch.toLowerCase())
  );

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Filter button removed as per user request */}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager columns={COLUMNS} visibility={visibility} order={order} onChange={setVisibility} onReorder={setOrder} />
            <div style={{ flex: 1, maxWidth: 480 }}>
              <SearchBox value={srch} onChange={setSrch} category={cat} onCategoryChange={setCat} placeholder="Search..." />
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
          <Table>
            <thead>
              <tr>
                {visibleColumns.map(col => (
                  <Th key={col.key}>{col.label}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((d, i) => (
                <TR key={d.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Cell key={col.key} colKey={col.key} d={d} C={C} />
                  ))}
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </Page>
  );
}
