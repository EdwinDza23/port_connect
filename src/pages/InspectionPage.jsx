import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import Ic from "../components/ui/Ic";
import { Btn, Card } from "../components/ui/primitives";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Table, Th, Td, TR, FilterBar, SearchBox } from "../components/ui/Table";
import ColumnManager from "../components/ui/ColumnManager";
import { useColumnVisibility } from "../hooks/useColumnVisibility";

const INSPECTIONS = [
  { on: "4598", vessel: "3R-2",              type: "FLOATING PRODUCTION UNIT", interval: "6 Months", dueDate: "19-Sep-2025", docCompany: "OOG-TKP PRODUCAO DE PETROLEO LTDA.",                     status: "Pending" },
  { on: "5076", vessel: "3R-3",              type: "FPSO",                     interval: "6 Months", dueDate: "24-Mar-2026", docCompany: "OOG-TKP PRODUCAO DE PETROLEO LTDA.",                     status: "Pending" },
  { on: "2354", vessel: "AAMIRA",            type: "GAS CARRIER",              interval: "12 Months", dueDate: "13-May-2026", docCompany: "SHELL INTERNATIONAL TRADING & SHIPPING COMPANY LIMITED", status: "Scheduled" },
  { on: "4453", vessel: "AARON S MCCALL",   type: "CREW BOAT",                interval: "12 Months", dueDate: "28-Feb-2026", docCompany: "SEACOR, MARINE LLC",                                  status: "Scheduled" },
  { on: "8638", vessel: "ABIGAIL-JOSEPH",   type: "FPSO",                     interval: "12 Months", dueDate: "06-Oct-2026", docCompany: "YINSON PRODUCTION AS",                                 status: "Pending" },
  { on: "5260", vessel: "ABTENAUER",        type: "BULK CARRIER",             interval: "12 Months", dueDate: "13-Sep-2026", docCompany: "ARISTON NAVIGATION CORPORATION",                    status: "Scheduled" },
  { on: "5261", vessel: "ABYSSINIAN",       type: "BULK CARRIER",             interval: "12 Months", dueDate: "21-Jun-2026", docCompany: "ARISTON NAVIGATION CORPORATION",                    status: "Pending" },
];

const COLUMNS = [
  { key: "on", label: "ON", fixed: true },
  { key: "vessel", label: "VESSEL NAME", defaultVisible: true },
  { key: "type", label: "VESSEL TYPE", defaultVisible: true },
  { key: "interval", label: "INSPECTION INTERVAL", defaultVisible: true },
  { key: "dueDate", label: "DUE DATE", defaultVisible: true },
  { key: "docCompany", label: "DOC COMPANY NAME", defaultVisible: true },
  { key: "status", label: "STATUS", fixed: true },
  { key: "action", label: "ACTION", fixed: true },
];

function Cell({ colKey, item, C }) {
  switch (colKey) {
    case "on": return <Td style={{ fontSize: 12, fontWeight: 600, color: C.t2 }}>{item.on}</Td>;
    case "vessel": return <Td style={{ fontSize: 13, fontWeight: 500, color: C.t1 }}>{item.vessel}</Td>;
    case "type": return <Td style={{ fontSize: 12.5, color: C.t2 }}>{item.type}</Td>;
    case "interval": return <Td style={{ fontSize: 12.5, color: C.t2 }}>{item.interval}</Td>;
    case "dueDate": return <Td style={{ fontSize: 12.5, color: C.amber, fontWeight: 600 }}>{item.dueDate}</Td>;
    case "docCompany": return <Td style={{ fontSize: 12.5, color: C.t2 }}>{item.docCompany}</Td>;
    case "status": return <Td><StatusBadge status={item.status} small /></Td>;
    case "action": return <Td><Btn variant="primary" size="sm" onClick={() => window.location.hash = '#schedule'}>Book</Btn></Td>;
    default: return null;
  }
}

export default function InspectionPage({ setTbKpis }) {
  const { C } = useTheme();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("Vessel");

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("inspection_columns", COLUMNS);





  const filtered = INSPECTIONS.filter(i =>
    (i.vessel.toLowerCase().includes(search.toLowerCase()) ||
     i.on.toLowerCase().includes(search.toLowerCase()) ||
     i.docCompany.toLowerCase().includes(search.toLowerCase()))
  );

  const stats = [
    { label: "Total",       val: INSPECTIONS.length,                                  color: C.blue,   bg: C.blueBg   },
    { label: "Pending",     val: INSPECTIONS.filter(i => i.status === "Pending").length,     color: C.amber,  bg: C.amberBg  },
    { label: "Scheduled",   val: INSPECTIONS.filter(i => i.status === "Scheduled").length,   color: C.blue,   bg: C.blueBg   },
  ];

  return (
    <div style={{ padding: "8px 20px 32px 20px", animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: "auto", order: -1 }}>
            <ColumnManager
              columns={COLUMNS}
              visibility={visibility}
              order={order}
              onChange={setVisibility}
              onReorder={setOrder}
            />
            <div style={{ flex: 1, maxWidth: 480 }}>
              <SearchBox 
                value={search} 
                onChange={setSearch} 
                category={cat}
                onCategoryChange={setCat}
                placeholder="Search vessel, ON, company…" 
              />
            </div>
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", flex: 1 }}>
          <Table>
            <thead>
              <tr>
                {visibleColumns.map(col => (
                  <Th key={col.key}>{col.label}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <TR key={item.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Cell key={col.key} colKey={col.key} item={item} C={C} />
                  ))}
                </TR>
              ))}
            </tbody>
          </Table>
          {filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: "center", color: C.t3 }}>No inspections found</div>
          )}
        </div>
      </div>
    </div>
  );
}
