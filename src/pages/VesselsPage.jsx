import { useState } from "react";
import { useTheme } from "../constants/ThemeContext";
import { VESSELS } from "../data/mockData";
import { Btn, Page, Card } from "../components/ui/primitives";
import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../components/ui/Table";
import Image from "../components/ui/Image";
import Ic from "../components/ui/Ic";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";

// ─── Column definitions ───────────────────────────────────────────────────────
const COLUMNS = [
  { key: "on", label: "ON", fixed: true },
  { key: "name", label: "VESSEL NAME", fixed: true },
  { key: "imo", label: "IMO NO.", defaultVisible: true },
  { key: "type", label: "VESSEL TYPE", defaultVisible: true },
  { key: "gt", label: "GT", defaultVisible: true },
  { key: "class", label: "CLASS SOCIETY", defaultVisible: true },
  { key: "docIssuer", label: "DOC ISSUER", defaultVisible: true },
  { key: "regDate", label: "REGISTRATION DATE", defaultVisible: true },
  { key: "company", label: "DOC COMPANY NAME", defaultVisible: true },
  { key: "action", label: "ACTION", fixed: true },
];

// ─── Cell renderer per column key ────────────────────────────────────────────
function Cell({ colKey, vessel, C, onSelect }) {
  switch (colKey) {
    case "on": return <Td style={{ color: C.t2, fontSize: 12.5 }}>{vessel.on}</Td>;
    case "name": return <Td style={{ fontWeight: 500, color: C.t1, fontSize: 12.5 }}>{vessel.name}</Td>;
    case "imo": return <Td style={{ fontSize: 12.5 }}>{vessel.imo}</Td>;
    case "type": return <Td style={{ fontSize: 12.5, maxWidth: 100 }}>{vessel.type}</Td>;
    case "gt": return <Td style={{ fontSize: 12.5 }}>{vessel.gt}</Td>;
    case "class": return <Td style={{ fontSize: 12.5 }}>{vessel.class}</Td>;
    case "docIssuer": return <Td style={{ fontSize: 12.5 }}>{vessel.docIssuer}</Td>;
    case "regDate": return <Td style={{ fontSize: 12.5 }}>{vessel.regDate}</Td>;
    case "company": return <Td style={{ fontSize: 12.5, maxWidth: 140, whiteSpace: "normal" }}>{vessel.company}</Td>;
    case "action": return (
      <Td>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Ic n="eye" s={16} c={C.accent} style={{ cursor: "pointer" }} />
          <Ic n="edit" s={16} c={C.accent} style={{ cursor: "pointer" }} />
          <Ic n="download" s={16} c={C.accent} style={{ cursor: "pointer" }} />
        </div>
      </Td>
    );
    default: return null;
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function VesselsPage({ onSelect }) {
  const { C } = useTheme();
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const [cat, setCat] = useState("Vessel");



  const { visibility, order, setVisibility, setOrder, visibleColumns: baseColumns } =
    useColumnVisibility("vessels_columns", COLUMNS);

  // Ensure ACTION column is always last
  const visibleColumns = [
    ...baseColumns.filter(col => col.key !== "action"),
    baseColumns.find(col => col.key === "action")
  ].filter(Boolean);

  const counts = {
    All: VESSELS.length,
    Active: VESSELS.filter(v => v.status === "Active").length,
    "Due Soon": VESSELS.filter(v => v.status === "Due Soon").length,
    Overdue: VESSELS.filter(v => v.status === "Overdue").length,
  };

  const list = VESSELS.filter(v => {
    const match = v.name.toLowerCase().includes(srch.toLowerCase()) ||
      v.company.toLowerCase().includes(srch.toLowerCase());
    return match && (fil === "All" || v.status === fil);
  });

  return (
    <Page>
      {/* <PageHeader
        title="Fleet Overview"
        subtitle={`${VESSELS.length} registered vessels`}
      /> */}

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div>
            <FilterBar options={["All", "Active", "Due Soon", "Overdue"]} active={fil} onChange={setFil} counts={counts} />
          </div>
          <div style={{ marginLeft: 16 }}>
            <DropFilter label="Type" value={cat} options={["All", "Bulk carrier", "Oil tanker", "Other cargo ship"]} onChange={setCat} C={C} />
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
              {list.map((v, i) => (
                <TR key={v.id} onClick={() => onSelect(v)} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Cell key={col.key} colKey={col.key} vessel={v} C={C} onSelect={onSelect} />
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
