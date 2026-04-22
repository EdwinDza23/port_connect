import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import { COMPANIES } from "../data/mockData";
import { Card, Btn, Page, PageHeader } from "../components/ui/primitives";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Table, Th, Td, TR, FilterBar, SearchBox } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";
import Ic from "../components/ui/Ic";

export default function CompanyPage() {
  const { C } = useTheme();
  const [srch, setSrch] = useState("");
  const [fil, setFil] = useState("All");
  const [cat, setCat] = useState("Vessel");

  const COLUMNS = [
    { key: "imo", label: "IMO No.", fixed: true, defaultVisible: true },
    { key: "name", label: "DOC Company Name", fixed: true, defaultVisible: true },
    { key: "docIssue", label: "DOC Issue", defaultVisible: true },
    { key: "docExpiry", label: "DOC Expiry", defaultVisible: true },
    { key: "vessels", label: "Vessel Count", defaultVisible: true },
    { key: "status", label: "DOC Status", defaultVisible: true },
    { key: "moreInfo", label: "More Info", fixed: true, defaultVisible: true },
  ];

  const { visibility, order, setVisibility, setOrder } = useColumnVisibility("companyPage_cols", COLUMNS);



  const visibleColumns = order
    .map(key => COLUMNS.find(c => c.key === key))
    .filter(c => c && visibility[c.key]);

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
          <FilterBar options={["All","EXP 180 Days","EXP 90 Days","Expired"]} active={fil} onChange={setFil} />
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager columns={COLUMNS} visibility={visibility} order={order} onChange={setVisibility} onReorder={setOrder} />
            <div style={{ flex: 1, maxWidth: 480 }}>
              <SearchBox value={srch} onChange={setSrch} category={cat} onCategoryChange={setCat} placeholder="Search..." />
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
          <Table>
            <thead><tr>{visibleColumns.map(h => <Th key={h.key}>{h.label}</Th>)}</tr></thead>
            <tbody>
              {COMPANIES.filter(c => c.name.toLowerCase().includes(srch.toLowerCase())).map((c, i) => (
                <TR key={i} onClick={() => {}}>  
                  {visibleColumns.map(col => (
                    <Td key={col.key}>
                      {col.key === "imo" && <span style={{ color: C.t3, fontSize: 12 }}>{c.imo}</span>}
                      {col.key === "name" && <span style={{ fontWeight: 600, color: C.t1 }}>{c.name}</span>}
                      {col.key === "docIssue" && <span style={{ color: C.t2, fontSize: 12 }}>{c.docIssue}</span>}
                      {col.key === "docExpiry" && <span style={{ color: C.t2, fontSize: 12 }}>{c.docExpiry}</span>}
                      {col.key === "vessels" && <span style={{ fontWeight: 700, color: C.accent }}>{c.vessels}</span>}
                      {col.key === "status" && <StatusBadge status={c.status} small />}
                      {col.key === "moreInfo" && (
                        <div style={{ display: "flex", justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
                          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: C.accent, fontWeight: 500 }}>
                            View <Ic n="chevR" s={13} c={C.accent} />
                          </span>
                        </div>
                      )}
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
