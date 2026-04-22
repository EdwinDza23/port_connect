import { useState } from "react";
import { useTheme } from "../constants/ThemeContext";
import { MAINTENANCE_TASKS } from "../data/mockData";
import {
  Card,
  KpiCard,
  Btn,
  Page,
  Badge
} from "../components/ui/primitives";
import { Table, Th, Td, TR, FilterBar } from "../components/ui/Table";

export default function MaintenancePage() {
  const { C } = useTheme();
  const [fil, setFil] = useState("All");

  // ✅ FIX: moved inside component so C is defined
  const PRI_COLOR = {
    High: C.red,
    Medium: C.amber,
    Low: C.green
  };

  const counts = {
    All: MAINTENANCE_TASKS.length,
    Pending: MAINTENANCE_TASKS.filter(t => t.status === "Pending").length,
    "In Progress": MAINTENANCE_TASKS.filter(t => t.status === "In Progress").length,
    Overdue: MAINTENANCE_TASKS.filter(t => t.status === "Overdue").length,
    Completed: MAINTENANCE_TASKS.filter(t => t.status === "Completed").length,
  };

  const list = MAINTENANCE_TASKS.filter(
    t => fil === "All" || t.status === fil
  );

  return (
    <Page>
      {/* <PageHeader
        title="Maintenance Tasks"
        subtitle="Scheduled and open maintenance across the fleet"
        actions={<Btn icon="plus">Add Task</Btn>}
      /> */}

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
          marginBottom: 22
        }}
      >
        <KpiCard label="Total Tasks" value={MAINTENANCE_TASKS.length} color={C.accent} />
        <KpiCard label="Pending" value={counts.Pending} color={C.amber} />
        <KpiCard label="In Progress" value={counts["In Progress"]} color={C.blue} />
        <KpiCard label="Overdue" value={counts.Overdue} color={C.red} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ borderBottom: `1px solid ${C.b1}` }}>
          <FilterBar
            options={["All", "Pending", "In Progress", "Overdue", "Completed", "Scheduled"]}
            active={fil}
            onChange={setFil}
            counts={counts}
          />
        </div>
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", flex: 1 , position: "relative", zIndex: 1 }}>
          <Table>
            <thead>
              <tr>
                {["Vessel","Task Description","Priority","Assignee","Due Date","Status","Action"].map(h => (
                  <Th key={h}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map(t => (
                <TR key={t.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{t.vessel}</Td>
                  <Td style={{ maxWidth: 260, fontSize: 13 }}>{t.task}</Td>
                  <Td>
                    <span style={{ fontSize: 12, fontWeight: 700, color: PRI_COLOR[t.priority] || C.t2 }}>{t.priority}</span>
                  </Td>
                  <Td style={{ fontSize: 12 }}>{t.assignee}</Td>
                  <Td style={{ fontSize: 12, color: t.status === "Overdue" ? C.red : C.t2 }}>{t.due}</Td>
                  <Td><Badge s={t.status} small /></Td>
                  <Td><Btn variant="outline" size="sm" icon="edit">Update</Btn></Td>
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </Page>
  );
}
