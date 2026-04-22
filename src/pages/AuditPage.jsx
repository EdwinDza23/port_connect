import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import Ic from "../components/ui/Ic";
import { Btn, Card, Page, PageHeader } from "../components/ui/primitives";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Table, Th, Td, TR, SearchBox, FilterBar } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";

const AUDITS = [
  { id: "A1", on: "9577", vessel: "ARACENA CARRIER",       category: "Other cargo ship", type: "ISM - INTERMEDIATE", region: "II B - Non-US",  dueDate: "26-Nov-2003", extended: "-", docCompany: "NORBULK SHIPPING UK LTD.",                     windowRange: ["26-May-2003", "26-May-2004"], status: "Pending" },
  { id: "A2", on: "6921", vessel: "PACIFIC A. DOROOCHI",   category: "Oil tanker",       type: "ISM - INTERMEDIATE", region: "II B - PIRAEUS", dueDate: "04-Aug-2024", extended: "-", docCompany: "FLEET MANAGEMENT LIMITED",                     windowRange: ["04-Feb-2024", "04-Feb-2025"], status: "Cost Pending" },
  { id: "A3", on: "9205", vessel: "PACIFIC TOPAZ",         category: "Oil tanker",       type: "MLC - INTERMEDIATE", region: "II B - PIRAEUS", dueDate: "03-Feb-2025", extended: "-", docCompany: "COLUMBIA SHIPMANAGEMENT (DEUTSCHLAND) GmbH", windowRange: ["03-Aug-2024", "03-Aug-2025"], status: "Approved" },
  { id: "A4", on: "6629", vessel: "GLORIUSHIP",            category: "Bulk carrier",     type: "ISM - INTERMEDIATE", region: "II B - Non-US",  dueDate: "22-Mar-2025", extended: "-", docCompany: "SEANERGY SHIPMANAGEMENT CORP",                windowRange: ["22-Sep-2024", "22-Sep-2025"], status: "Approved" },
  { id: "A5", on: "6629", vessel: "GLORIUSHIP",            category: "Bulk carrier",     type: "MLC - INTERMEDIATE", region: "II B - Non-US",  dueDate: "22-Mar-2025", extended: "-", docCompany: "SEANERGY SHIPMANAGEMENT CORP",                windowRange: ["22-Sep-2024", "22-Sep-2025"], status: "Pending" },
  { id: "A6", on: "9901", vessel: "MAREM",                 category: "Bulk carrier",     type: "ISM - INTERMEDIATE", region: "II A - US",     dueDate: "14-May-2025", extended: "-", docCompany: "VG SHIPMANAGEMENT S.A.",                     windowRange: ["14-Nov-2024", "14-Nov-2025"], status: "Cost Pending" },
  { id: "A7", on: "9221", vessel: "ASIAN ISLAND",          category: "Other cargo ship", type: "ISM - INTERMEDIATE", region: "II A - US",     dueDate: "14-May-2025", extended: "-", docCompany: "FAIR FIELD SHIPPING CO., LTD.",               windowRange: ["14-Nov-2024", "14-Nov-2025"], status: "Approved" },
  { id: "A8", on: "9000", vessel: "UNKNOWN",               category: "Oil tanker",       type: "ISM - INTERMEDIATE", region: "II B - PIRAEUS", dueDate: "15-May-2025", extended: "-", docCompany: "ANGLO-EASTERN TANKER",                      windowRange: ["15-Nov-2024", "15-Nov-2025"], status: "Pending" },
];

const COLUMNS = [
  { key: "on", label: "ON" },
  { key: "vessel", label: "VESSEL NAME", defaultVisible: true },
  { key: "category", label: "SOLAS CATEGORY", defaultVisible: true },
  { key: "type", label: "TYPE - SUB TYPE", defaultVisible: true },
  { key: "dueDate", label: "NEXT AUDIT DUE DATE", defaultVisible: true },
  { key: "extended", label: "EXTENDED DUE DATE", defaultVisible: true },
  { key: "docCompany", label: "DOC COMPANY NAME", defaultVisible: true },
  { key: "windowRange", label: "WINDOW RANGE", defaultVisible: true },
  { key: "status", label: "STATUS", defaultVisible: true },
  { key: "action", label: "Action", defaultVisible: true },
];

const TYPE_OPTIONS   = ["All", ...new Set(AUDITS.map(a => a.type))];
const REGION_OPTIONS = ["All", ...new Set(AUDITS.map(a => a.region))];

function DropFilter({ label, value, options, onChange, C }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontSize: 12, color: C.t3, fontWeight: 500, whiteSpace: "nowrap" }}>{label}:</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          fontSize: 12, fontWeight: 500, color: C.t1, background: C.bg2,
          border: `1px solid ${C.b2}`, borderRadius: C.radius6, padding: "5px 10px",
          cursor: "pointer", outline: "none", appearance: "none",
          paddingRight: 24, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%238FA3C8' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat", backgroundPosition: "right 8px center",
        }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export default function AuditPage({ go, setTbActions }) {
  const { C } = useTheme();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Vessel");
  const [typeFilter, setTypeFilter] = useState("All");
  const [regionFilter, setRegionFilter] = useState("All");

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("audit_columns", COLUMNS);

  useEffect(() => {
    setTbActions(
      <Btn onClick={() => {}} style={{ background: C.accent, color: "#fff", borderColor: C.accent }}>Audit History</Btn>
    );
  }, [setTbActions]);

  const filtered = AUDITS.filter(a =>
    (typeFilter === "All" || a.type === typeFilter) &&
    (regionFilter === "All" || a.region === regionFilter) &&
    (a.vessel.toLowerCase().includes(search.toLowerCase()) ||
     a.on.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager columns={COLUMNS} visibility={visibility} order={order} onChange={setVisibility} onReorder={setOrder} />
            <div style={{ flex: 1, maxWidth: 480 }}>
              <SearchBox value={search} onChange={setSearch} category={cat} onCategoryChange={setCat} placeholder="Search..." />
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
          <Table style={{ minWidth: 1000 }}>
            <thead><tr>{visibleColumns.map(col => <Th key={col.key}>{col.label}</Th>)}</tr></thead>
            <tbody>
              {filtered.map((item, i) => (
                <TR key={item.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Td key={col.key}>
                      {col.key === "on"          && <span style={{ fontSize: 12, color: C.t3 }}>{item.on}</span>}
                      {col.key === "vessel"       && <span style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{item.vessel}</span>}
                      {col.key === "category"     && <span style={{ fontSize: 12.5, color: C.t2 }}>{item.category}</span>}
                      {col.key === "type"         && <span style={{ fontSize: 12.5, color: C.t2 }}>{item.type}</span>}
                      {col.key === "dueDate"      && <span style={{ fontSize: 12.5, color: C.t2 }}>{item.dueDate}</span>}
                      {col.key === "extended"     && <span style={{ fontSize: 12.5, color: C.t2 }}>{item.extended}</span>}
                      {col.key === "docCompany"   && <span style={{ fontSize: 12.5, color: C.t2 }}>{item.docCompany}</span>}
                      {col.key === "windowRange"  && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span style={{ fontSize: 12, color: "#E87C21", fontWeight: 600 }}>{item.windowRange[0]}</span>
                          <span style={{ fontSize: 12, color: "#E87C21", fontWeight: 600 }}>{item.windowRange[1]}</span>
                        </div>
                      )}
                      {col.key === "status" && <StatusBadge status={item.status} />}
                      {col.key === "action" && <Btn variant="primary" size="sm" onClick={() => {}}>Book</Btn>}
                    </Td>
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
