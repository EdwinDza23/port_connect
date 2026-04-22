import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import { FINDINGS } from "../data/mockData";
import { Card, Btn, Page } from "../components/ui/primitives";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Table, Th, Td, TR, FilterBar, SearchBox } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";

const COLUMNS = [
{ key: "on",      label: "O.N.",         fixed: true, width: "80px" },
  { key: "vessel",  label: "VESSEL NAME",  defaultVisible: true, width: "auto", flexGrow: 2 },
  { key: "type",    label: "TYPE - SUBTYPE",         defaultVisible: true, width: "auto", flexGrow: 1 },
  { key: "cat",     label: "CATEGORY",     defaultVisible: true, width: "auto", flexGrow: 1 },
  { key: "element", label: "ELEMENT",      defaultVisible: true, width: "auto", flexGrow: 1 },
  { key: "status",  label: "STATUS",       defaultVisible: true, width: "140px" },
  { key: "due",     label: "DUE / ACTION", defaultVisible: true, width: "200px" },
];

function Cell({ colKey, col, f, C }) {
  switch (colKey) {
    case "on":      return <Td style={{ color: C.t3, fontSize: 11.5, width: col?.width || 'auto' }}>{f.on}</Td>;
    case "vessel":  return <Td style={{ fontWeight: 600, color: C.t1, width: col?.width || 'auto', flex: col?.flexGrow ? `1 ${col.flexGrow}` : 'none' }}>{f.vessel}</Td>;
    case "type":    return <Td style={{ fontSize: 12, width: col?.width || 'auto', flex: col?.flexGrow ? `1 ${col.flexGrow}` : 'none' }}>{f.type}</Td>;
    case "cat":     return <Td style={{ fontSize: 12, width: col?.width || 'auto', flex: col?.flexGrow ? `1 ${col.flexGrow}` : 'none' }}>{f.cat}</Td>;
    case "element": return <Td style={{ fontSize: 12, color: C.t2, width: col?.width || 'auto', flex: col?.flexGrow ? `1 ${col.flexGrow}` : 'none' }}>{f.element}</Td>;
    case "status": return <Td style={{ width: col?.width || 'auto' }}><StatusBadge status={f.status} small /></Td>;
    case "due": return <Td style={{ fontSize: 11.5, color: C.t3, maxWidth: 180, whiteSpace: "normal", width: col?.width || '200px' }}>{f.due}</Td>;
    default: return null;
  }
}

export default function FindingsPage({ setTbActions }) {
  const { C } = useTheme();
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const [cat, setCat] = useState("Vessel");

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("findings_columns", COLUMNS);

  const counts = {
    All:                  FINDINGS.length,
    "Open":               FINDINGS.filter(f => f.status === "OPEN").length,
    "Plan Accepted":      FINDINGS.filter(f => f.status === "PLAN ACCEPTED").length,
    "Downgraded":         FINDINGS.filter(f => f.status === "DOWNGRADED").length,
  };

  useEffect(() => {
    setTbActions(null);
  }, [setTbActions]);

  const list = FINDINGS.filter(f =>
    (fil === "All" ||
      (fil === "Open" && f.status === "OPEN") ||
      (fil === "Plan Accepted" && f.status === "PLAN ACCEPTED") ||
      (fil === "Downgraded" && f.status === "DOWNGRADED")
    ) &&
    f.vessel.toLowerCase().includes(srch.toLowerCase())
  );

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <FilterBar options={["All", "Def", "FAI", "MF", "MNC", "NC", "SD"]} active={fil} onChange={setFil} counts={counts} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager columns={COLUMNS} visibility={visibility} order={order} onChange={setVisibility} onReorder={setOrder} />
            <div style={{ flex: 1, maxWidth: 480 }}>
              <SearchBox value={srch} onChange={setSrch} category={cat} onCategoryChange={setCat} placeholder="Search vessels..." />
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
          <Table>
            <thead>
              <tr>{visibleColumns.map(col => <Th key={col.key} style={{ width: col.width || 'auto', flex: col.flexGrow ? `1 ${col.flexGrow}` : 'none', minWidth: col.width || 0 }}>{col.label}</Th>)}</tr>
            </thead>
            <tbody>
              {list.map((f, i) => (
                <TR key={f.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => <Cell key={col.key} colKey={col.key} col={col} f={f} C={C} />)}
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </Page>
  );
}
