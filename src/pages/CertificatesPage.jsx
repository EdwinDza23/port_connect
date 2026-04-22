import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import { CERTIFICATES } from "../data/mockData";
import { Card, Btn, Page } from "../components/ui/primitives";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Table, Th, Td, TR, FilterBar, SearchBox } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";

const COLUMNS = [
  { key: "on", label: "ON", fixed: true },
  { key: "vessel", label: "Vessel", defaultVisible: true },
  { key: "type", label: "Certificate Type", defaultVisible: true },
  { key: "issueDate", label: "Issue Date", defaultVisible: true },
  { key: "expiryDate", label: "Expiry Date", defaultVisible: true },
  { key: "location", label: "Location", defaultVisible: true },
  { key: "status", label: "Status", fixed: true },
  { key: "action", label: "", fixed: true },
];

function Cell({ colKey, c, C }) {
  switch (colKey) {
    case "on": return <Td style={{ color: C.t3, fontSize: 11.5 }}>{c.on}</Td>;
    case "vessel": return <Td style={{ fontWeight: 600, color: C.t1 }}>{c.vessel}</Td>;
    case "type": return <Td style={{ fontWeight: 500 }}>{c.type}</Td>;
    case "issueDate": return <Td style={{ color: C.t3, fontSize: 12 }}>{c.issueDate}</Td>;
    case "expiryDate": return <Td style={{ color: c.status === "Expired" ? C.red : c.status === "Due Soon" ? C.amber : C.t3, fontSize: 12, fontWeight: c.status !== "Valid" ? 600 : 400 }}>{c.expiryDate}</Td>;
    case "location": return <Td style={{ fontSize: 12 }}>{c.location}</Td>;
    case "status": return <Td><StatusBadge status={c.status} small /></Td>;
    case "action": return <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>;
    default: return null;
  }
}

export default function CertificatesPage({ setTbActions }) {
  const { C } = useTheme();
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const [cat, setCat] = useState("Vessel");

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("certificates_columns", COLUMNS);

  const counts = {
    All: CERTIFICATES.length,
    Valid: CERTIFICATES.filter(c => c.status === "Valid").length,
    "Due Soon": CERTIFICATES.filter(c => c.status === "Due Soon").length,
    Expired: CERTIFICATES.filter(c => c.status === "Expired").length,
  };

  useEffect(() => {
    setTbActions(null);
  }, [setTbActions]);

  const list = CERTIFICATES.filter(c =>
    (fil === "All" || c.status === fil) &&
    (c.vessel.toLowerCase().includes(srch.toLowerCase()) || c.type.toLowerCase().includes(srch.toLowerCase()))
  );

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <FilterBar options={["All", "ISS", "REI", "EXT", "END"]} active={fil} onChange={setFil} counts={counts} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager
              columns={COLUMNS}
              visibility={visibility}
              order={order}
              onChange={setVisibility}
              onReorder={setOrder}
            />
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
              {list.map((c, i) => (
                <TR key={c.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Cell key={col.key} colKey={col.key} c={c} C={C} />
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
