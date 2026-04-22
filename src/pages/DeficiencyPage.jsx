import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import { DEFICIENCIES } from "../data/mockData";
import { Card, Btn, Page } from "../components/ui/primitives";
import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../components/ui/Table";
import { StatusBadge } from "../components/ui/StatusBadge";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";
import Ic from "../components/ui/Ic";

const COLUMNS = [
  { key: "on",          label: "O.N.",          fixed: true },
  { key: "vessel",      label: "VESSEL NAME",   defaultVisible: true },
  { key: "inspType",    label: "INSP. TYPE",    defaultVisible: true },
  { key: "category",    label: "CATEGORY",      defaultVisible: true },
  { key: "description", label: "DESCRIPTION",   defaultVisible: true },
  { key: "issued",      label: "ISSUED DATE",   defaultVisible: true },
  { key: "rectDate",    label: "RECTIFICATION DATE", defaultVisible: true },
  { key: "status",      label: "STATUS",        defaultVisible: true },
  { key: "rectDoc",     label: "RECTIFICATION DOC", fixed: true },
];

function Cell({ colKey, d, C }) {
  switch (colKey) {
    case "on":          return <Td style={{ color: C.t3, fontSize: 11.5 }}>{d.on}</Td>;
    case "vessel":      return <Td style={{ fontWeight: 600, color: C.t1 }}>{d.vessel}</Td>;
    case "inspType":    return <Td style={{ fontSize: 12 }}>{d.inspType}</Td>;
    case "category":    return <Td style={{ fontSize: 12, maxWidth: 140, whiteSpace: "normal" }}>{d.category}</Td>;
    case "description": return <Td style={{ fontSize: 12, maxWidth: 220, whiteSpace: "normal", color: C.t2 }}>{d.description}</Td>;
    case "issued":      return <Td style={{ fontSize: 12, color: C.t3 }}>{d.issued}</Td>;
    case "rectDate":    return <Td style={{ fontSize: 12, color: C.t3 }}>{d.rectDate}</Td>;
    case "status":      return (
      <Td>
        <StatusBadge status={d.status} small />
      </Td>
    );
    case "rectDoc":     return (
      <Td>
        <Btn 
          variant="primary" 
          size="sm"
          disabled={!d.rectDoc}
          style={{
            background: d.rectDoc ? C.blue : C.bg3,
            color: d.rectDoc ? "#fff" : C.t4,
            border: "none",
            cursor: d.rectDoc ? "pointer" : "not-allowed",
            opacity: d.rectDoc ? 1 : 0.5
          }}
          onClick={() => d.rectDoc && alert("Opening rectification document...")}
        >
          View
        </Btn>
      </Td>
    );
    default: return null;
  }
}

export default function DeficiencyPage({ setTbActions }) {
  const { C } = useTheme();
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const [cat, setCat] = useState("Vessel");
  const [selectedDef, setSelectedDef] = useState(null);

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("deficiency_columns", COLUMNS);

  const counts = {
    All:    DEFICIENCIES.length,
    Open:   DEFICIENCIES.filter(d => d.status === "OPEN").length,
    Closed: DEFICIENCIES.filter(d => d.status === "CLOSED").length,
  };

  useEffect(() => {
    setTbActions(null);
  }, [setTbActions]);

  const list = DEFICIENCIES.filter(d =>
    (fil === "All" || d.status === fil.toUpperCase()) &&
    d.vessel.toLowerCase().includes(srch.toLowerCase())
  );

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <DropFilter label="Inspection Type" options={["All", "PSC", "Flag State", "Safety"]} value={fil} onChange={setFil} C={C} />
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
              <tr>{visibleColumns.map(col => <Th key={col.key}>{col.label}</Th>)}</tr>
            </thead>
            <tbody>
              {list.map((d, i) => (
                <TR key={d.id} onClick={() => setSelectedDef(d)} even={i % 2 === 1} style={{ cursor: "pointer" }}>
                  {visibleColumns.map(col => <Cell key={col.key} colKey={col.key} d={d} C={C} />)}
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
      </div>

      {selectedDef && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end", zIndex: 999 }} onClick={() => setSelectedDef(null)}>
          <div style={{ background: C.bg0, width: "100%", maxHeight: "90vh", overflowY: "auto", borderRadius: "20px 20px 0 0", padding: "32px", boxShadow: "0 -8px 32px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", marginBottom: 28 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: C.t1, margin: 0 }}>Deficiency Details</h2>
                <p style={{ fontSize: 12, color: C.t3, margin: "4px 0 0" }}>O.N. {selectedDef.on}</p>
              </div>
              <button onClick={() => setSelectedDef(null)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: C.t3 }}>×</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 28 }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Vessel</p>
                <p style={{ fontSize: 15, fontWeight: 600, color: C.t1, margin: 0 }}>{selectedDef.vessel}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Inspection Type</p>
                <p style={{ fontSize: 15, fontWeight: 600, color: C.t1, margin: 0 }}>{selectedDef.inspType}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Category</p>
                <p style={{ fontSize: 15, fontWeight: 600, color: C.t1, margin: 0 }}>{selectedDef.category}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Status</p>
                <StatusBadge status={selectedDef.status} />
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 8px" }}>Description</p>
              <p style={{ fontSize: 14, color: C.t2, lineHeight: 1.6, margin: 0 }}>{selectedDef.description}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, paddingTop: 24, borderTop: `1px solid ${C.b1}` }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Issued Date</p>
                <p style={{ fontSize: 15, fontWeight: 600, color: C.t1, margin: 0 }}>{selectedDef.issued}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Rectification Date</p>
                <p style={{ fontSize: 15, fontWeight: 600, color: C.t1, margin: 0 }}>{selectedDef.rectDate}</p>
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 6px" }}>Rectification Document</p>
                <div style={{ 
                  display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 16px", borderRadius: C.radius8,
                  background: selectedDef.rectDoc ? C.accentSoft : C.bg3, 
                  border: `1px solid ${selectedDef.rectDoc ? C.accent + "33" : C.b2}`,
                  cursor: selectedDef.rectDoc ? "pointer" : "default",
                  opacity: selectedDef.rectDoc ? 1 : 0.6
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Ic n="download" s={15} c={selectedDef.rectDoc ? C.accent : C.t3} />
                    <Ic n="lock" s={13} c={selectedDef.rectDoc ? C.accent : C.t3} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: selectedDef.rectDoc ? C.accent : C.t3 }}>
                    {selectedDef.rectDoc ? "Download Document" : "No Document Available"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
