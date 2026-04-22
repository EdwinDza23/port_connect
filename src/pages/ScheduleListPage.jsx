import { useState } from "react";
import { useTheme } from "../constants/ThemeContext";
import { SCHEDULES } from "../data/mockData";
import { Card, Btn, Page, PageHeader } from "../components/ui/primitives";
import { Badge } from "../components/ui/primitives";
import { Table, Th, Td, TR, FilterBar, SearchBox } from "../components/ui/Table";

export default function ScheduleListPage({ go }) {
  const { C } = useTheme();
  const [fil, setFil] = useState("All");
  const [srch, setSrch] = useState("");
  const [cat, setCat] = useState("Vessel");

  const list = SCHEDULES.filter(s => 
    (fil === "All" || s.schedStatus === fil) &&
    (s.vessel.toLowerCase().includes(srch.toLowerCase()) || s.company.toLowerCase().includes(srch.toLowerCase()))
  );

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "space-between", position: "relative", zIndex: 100 }}>
          <FilterBar options={["All","Overdue","Due Soon","Upcoming"]} active={fil} onChange={setFil} />
          <div style={{ flex: 1, maxWidth: 480, display: "flex", justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
            <SearchBox value={srch} onChange={setSrch} category={cat} onCategoryChange={setCat} placeholder="Search vessel..." />
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
          <Table>
            <thead><tr>{["ON","Vessel Name","SOLAS Category","Type - Sub Type","Next Audit Due","Extended Due","DOC Company","Window Range","Status","Action"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {list.map(s => (
                <TR key={s.id}>
                  <Td style={{ color: C.t3, fontSize: 11.5 }}>{s.on}</Td>
                  <Td style={{ fontWeight: 700, color: C.t1 }}>{s.vessel}</Td>
                  <Td style={{ fontSize: 12 }}>Bulk carrier</Td>
                  <Td style={{ fontSize: 12 }}>{s.type}</Td>
                  <Td style={{ color: s.schedStatus === "Overdue" ? C.red : C.t2 }}>{s.nextDue}</Td>
                  <Td style={{ color: C.t3 }}>{s.extended}</Td>
                  <Td style={{ fontSize: 12, maxWidth: 180 }}>{s.company}</Td>
                  <Td style={{ fontSize: 12, color: s.schedStatus === "Overdue" ? C.red : s.schedStatus === "Due Soon" ? C.amber : C.t3 }}>{s.window}</Td>
                  <Td><Badge s={s.schedStatus} small /></Td>
                  <Td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <Btn variant="primary" size="sm" onClick={() => go("schedule")}>Book</Btn>
                      <Btn variant="ghost" size="sm" icon="eye" />
                    </div>
                  </Td>
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </Page>
  );
}
