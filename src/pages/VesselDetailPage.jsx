import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import { INSPECTIONS, DEFICIENCIES, CERTIFICATES, STATUTORY_DOCS } from "../data/mockData";
import { Card, SectionHead, Btn, Page } from "../components/ui/primitives";
import { Badge } from "../components/ui/primitives";
import { Table, Th, Td, TR } from "../components/ui/Table";
import Ic from "../components/ui/Ic";

const TABS = [
  { key: "overview",     label: "Overview"     },
  { key: "inspections",  label: "Inspections"  },
  { key: "issues",       label: "Issues"       },
  { key: "certificates", label: "Certificates" },
  { key: "documents",    label: "Documents"    },
];

export default function VesselDetailPage({ vessel, go, setTbActions }) {
  const { C } = useTheme();
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    setTbActions(<Btn icon="edit" onClick={() => {}}>Edit Details</Btn>);
  }, [setTbActions]);

  const vInsp = INSPECTIONS.filter(i => i.vessel === vessel.name);
  const vDef  = DEFICIENCIES.filter(d => d.on === vessel.on);
  const vCert = CERTIFICATES.filter(c => c.on === vessel.on);

  const compColor = vessel.compliance >= 85 ? C.green : vessel.compliance >= 65 ? C.amber : C.red;

  return (
    <Page>
      {/* Header */}
      <Card style={{ marginBottom: 18, padding: "22px 26px" }} className="fade-up">
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{
            width: 54, height: 54, borderRadius: C.radius12,
            background: `linear-gradient(135deg, ${C.accent}33, ${C.accent}11)`,
            border: `1px solid ${C.bAccent}`,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Ic n="ship2" s={26} c={C.accent} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <Badge s={vessel.status} />
            </div>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[["ON", vessel.on],["IMO", vessel.imo],["Type", vessel.type],["Flag", vessel.flag],["GT", vessel.gt.toLocaleString()],["Built", vessel.built],["Class", vessel.class]].map(([k, val]) => (
                <div key={k}>
                  <span style={{ fontSize: 11.5, color: C.t3, fontWeight: 600 }}>{k}: </span>
                  <span style={{ fontSize: 12.5, color: C.t1, fontWeight: 500 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
          <Btn variant="outline" icon="schedule" onClick={() => go("schedule")}>Schedule Inspection</Btn>
        </div>
      </Card>



      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, borderBottom: `1px solid ${C.b2}`, marginBottom: 20 }} className="fade-up-2">
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: "10px 20px", fontSize: 13.5, fontWeight: tab === t.key ? 700 : 400,
            color: tab === t.key ? C.blue : C.t3,
            borderBottom: tab === t.key ? `2px solid ${C.accent}` : "2px solid transparent",
            cursor: "pointer", background: "none", border: "none",
          }}>{t.label}</button>
        ))}
      </div>

      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="fade-up">
          <Card>
            <SectionHead title="Issue Breakdown" />
            {[
              { l: "Open Deficiencies",  n: vDef.filter(d => d.status === "Open").length, c: C.red   },
              { l: "Open Findings",      n: 1,                                             c: C.amber },
              { l: "Resolved (30 days)", n: 2,                                             c: C.green },
            ].map(it => (
              <div key={it.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: `1px solid ${C.b1}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: it.c }} />
                  <span style={{ fontSize: 13, color: C.t2 }}>{it.l}</span>
                </div>
                <span style={{ fontSize: 17, fontWeight: 800, color: it.c }}>{it.n}</span>
              </div>
            ))}
          </Card>
          <Card>
            <SectionHead title="Recent Inspections" />
            {(vInsp.length ? vInsp : INSPECTIONS.slice(0, 3)).map(i => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "11px 0", borderBottom: `1px solid ${C.b1}` }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{i.type}</div>
                  <div style={{ fontSize: 11.5, color: C.t3, marginTop: 2 }}>{i.date} · {i.port}</div>
                </div>
                <Badge s={i.status} small />
              </div>
            ))}
          </Card>
          <Card style={{ gridColumn: "span 2" }}>
            <SectionHead title="Compliance Trend" sub="Last 6 audits" />
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 90 }}>
              {[72, 68, 75, 80, 78, vessel.compliance].map((val, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                  <div style={{ width: "100%", borderRadius: "5px 5px 0 0", height: `${val * 0.72}px`, background: i === 5 ? C.accent : C.bg4 }} />
                  <span style={{ fontSize: 9.5, color: C.t4 }}>{val}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "inspections" && (
        <Card className="fade-up">
          <Table>
            <thead><tr>{["Type","Date","Port","Country","Inspector","Deficiencies","Findings","Status"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {(vInsp.length ? vInsp : INSPECTIONS.slice(0, 3)).map(i => (
                <TR key={i.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{i.type}</Td>
                  <Td>{i.date}</Td><Td>{i.port}</Td><Td>{i.country}</Td><Td>{i.inspector}</Td>
                  <Td><span style={{ fontWeight: 700, color: i.deficiencies > 3 ? C.red : i.deficiencies > 0 ? C.amber : C.green }}>{i.deficiencies}</span></Td>
                  <Td><span style={{ fontWeight: 700, color: i.findings > 0 ? C.amber : C.green }}>{i.findings}</span></Td>
                  <Td><Badge s={i.status} small /></Td>
                </TR>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      {tab === "issues" && (
        <Card className="fade-up">
          <SectionHead title="All Issues" sub="Deficiencies + Findings merged" />
          <Table>
            <thead><tr>{["Source","Category","Description","Issued","Due","Status","Doc"].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {(vDef.length ? vDef : DEFICIENCIES.slice(0, 4)).map(d => (
                <TR key={d.id}>
                  <Td><Badge s="Deficiency" small /></Td>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{d.category}</Td>
                  <Td style={{ maxWidth: 280, fontSize: 12.5 }}>{d.description}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.issued}</Td>
                  <Td style={{ color: C.t3, fontSize: 12 }}>{d.due}</Td>
                  <Td><Badge s={d.status} small /></Td>
                  <Td>
                    {d.doc ? (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: C.accent, fontWeight: 500, cursor: "pointer" }}>
                        <Ic n="download" s={13} c={C.accent} /> Doc
                      </span>
                    ) : (
                      <span style={{ fontSize: 12, color: C.t4 }}>—</span>
                    )}
                  </Td>
                </TR>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      {tab === "certificates" && (
        <Card className="fade-up">
          <Table>
            <thead><tr>{["Certificate Type","Issue Date","Expiry Date","Location","Status",""].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {(vCert.length ? vCert : CERTIFICATES.slice(0, 4)).map(c => (
                <TR key={c.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{c.type}</Td>
                  <Td>{c.issueDate}</Td><Td>{c.expiryDate}</Td><Td>{c.location}</Td>
                  <Td><Badge s={c.status} small /></Td>
                  <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>
                </TR>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      {tab === "documents" && (
        <Card className="fade-up">
          <Table>
            <thead><tr>{["Document Type","Review Date","Approval Date","Location","SOC",""].map(h => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {STATUTORY_DOCS.slice(0, 5).map(d => (
                <TR key={d.id}>
                  <Td style={{ fontWeight: 600, color: C.t1 }}>{d.type}</Td>
                  <Td style={{ color: C.t3 }}>{d.reviewDate}</Td>
                  <Td style={{ color: C.t3 }}>{d.approvalDate}</Td>
                  <Td>{d.location}</Td><Td>{d.soc}</Td>
                  <Td><Btn variant="outline" size="sm" icon="download">Download</Btn></Td>
                </TR>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </Page>
  );
}
