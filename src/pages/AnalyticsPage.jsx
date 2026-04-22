import { useTheme } from "../constants/ThemeContext";
import { BI_DATA } from "../data/mockData";
import { Card, KpiCard, SectionHead, Page, PageHeader } from "../components/ui/primitives";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function AnalyticsPage() {
  const { C } = useTheme();
  const maxInsp = Math.max(...BI_DATA.monthlyInspections);
  const maxDef  = Math.max(...BI_DATA.defByCategory.map(d => d.count));

  return (
    <Page>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 22 }}>
        <KpiCard label="Fleet Compliance" value="81%"  color={C.green}  icon="trending"   trend={3}  />
        <KpiCard label="Avg Open Issues"  value="3.6"  color={C.amber}  icon="deficiency" trend={-8} />
        <KpiCard label="Inspections YTD"  value="741"  color={C.accent} icon="schedule"   trend={12} />
        <KpiCard label="Closed Rate"      value="92%"  color={C.teal}   icon="check"      trend={5}  />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <Card>
          <SectionHead title="Monthly Inspections" sub="Jan – Dec current year" />
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 120 }}>
            {BI_DATA.monthlyInspections.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <span style={{ fontSize: 9.5, color: C.t3 }}>{v}</span>
                <div style={{ width: "100%", borderRadius: "4px 4px 0 0", height: `${(v / maxInsp) * 100}px`, background: `linear-gradient(180deg, ${C.accent}, ${C.accent}88)` }} />
                <span style={{ fontSize: 9, color: C.t4 }}>{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHead title="Deficiencies by Category" sub="Top 6 categories" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {BI_DATA.defByCategory.map(d => (
              <div key={d.cat}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 12.5, color: C.t2 }}>{d.cat}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: C.t1 }}>{d.count}</span>
                </div>
                <div style={{ background: C.bg4, borderRadius: C.radius4, height: 5 }}>
                  <div style={{ width: `${(d.count / maxDef) * 100}%`, background: `linear-gradient(90deg, ${C.accent}, ${C.blue})`, borderRadius: C.radius4, height: 5 }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <SectionHead title="Compliance by Company" sub="Average compliance score" />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {BI_DATA.complianceByFleet.map(d => {
              const c = d.score >= 85 ? C.green : d.score >= 65 ? C.amber : C.red;
              return (
                <div key={d.company}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12.5, color: C.t2 }}>{d.company}</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: c }}>{d.score}%</span>
                  </div>
                  <div style={{ background: C.bg4, borderRadius: C.radius4, height: 6 }}>
                    <div style={{ width: `${d.score}%`, background: c, borderRadius: C.radius4, height: 6 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <SectionHead title="Fleet Health Summary" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "Total Vessels",     value: "10",  color: C.accent },
              { label: "Active Vessels",    value: "7",   color: C.green  },
              { label: "Total Inspections", value: "741", color: C.blue   },
              { label: "Open Deficiencies", value: "840", color: C.red    },
              { label: "Open Findings",     value: "121", color: C.amber  },
              { label: "Certs Valid",       value: "6/8", color: C.teal   },
              { label: "Requests Pending",  value: "3",   color: C.purple },
              { label: "Avg Compliance",    value: "81%", color: C.green  },
            ].map(s => (
              <div key={s.label} style={{ background: C.bg3, borderRadius: C.radius12, padding: "12px 14px", border: `1px solid ${C.b1}` }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: C.t3, marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Page>
  );
}
