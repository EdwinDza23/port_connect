import React from "react";
import { useTheme } from "../constants/ThemeContext";
import { BI_DATA } from "../data/mockData";
import { KpiCard, Page } from "../components/ui/primitives";
import Ic from "../components/ui/Ic";

const PIE_COLORS = ["#DC2626", "#F59E0B", "#3985C6", "#2563EB", "#06B6D4", "#8B5CF6"];

function DonutChart({ data, size = 130 }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 10, inner = r * 0.58;
  let angle = -Math.PI / 2;
  const slices = data.map((d, i) => {
    const sweep = (d.count / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    angle += sweep;
    const x2 = cx + r * Math.cos(angle), y2 = cy + r * Math.sin(angle);
    const ix1 = cx + inner * Math.cos(angle - sweep), iy1 = cy + inner * Math.sin(angle - sweep);
    const ix2 = cx + inner * Math.cos(angle), iy2 = cy + inner * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    return {
      path: `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${inner} ${inner} 0 ${large} 0 ${ix1} ${iy1} Z`,
      color: PIE_COLORS[i % PIE_COLORS.length],
    };
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      {slices.map((s, i) => (
        <path key={i} d={s.path} fill={s.color} stroke="transparent" strokeWidth={1.5}>
          <title>{data[i].cat}: {data[i].count}</title>
        </path>
      ))}
      <text x={cx} y={cy - 7} textAnchor="middle" fontSize="22" fontWeight="800" fill="currentColor">{total}</text>
      <text x={cx} y={cy + 11} textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1" fill="#71717A">TOTAL</text>
    </svg>
  );
}

function TrendChart({ data, labels, color = "#3B82F6", height = 120 }) {
  const max = Math.max(...data) * 1.2 || 1;
  const w = 400;
  const h = height;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => ({ x: i * step, y: h - (v / max) * h }));
  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(" L ")}`;
  const areaD = `${pathD} L ${points[points.length - 1].x},${h} L 0,${h} Z`;

  return (
    <div style={{ width: "100%", height, position: "relative", marginTop: 15 }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(f => (
          <line key={f} x1="0" y1={h * f} x2={w} y2={h * f} stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
        ))}

        <path d={areaD} fill="url(#trendGradient)" style={{ transition: "all 0.4s ease" }} />
        <path d={pathD} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "all 0.4s ease" }} />

        {points.map((p, i) => (
          (i === points.length - 1 || i === 0 || i % Math.ceil(data.length / 6) === 0) && (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="4" fill="#FFF" stroke={color} strokeWidth="2.5" />
              <text x={p.x} y={h + 18} textAnchor="middle" fontSize="10" fontWeight="600" fill="#71717A" style={{ textTransform: "uppercase" }}>
                {labels[i]}
              </text>
            </g>
          )
        ))}
      </svg>
    </div>
  );
}

export default function DashboardPage({ go }) {
  const { C } = useTheme();
  const [drillView, setDrillView] = React.useState("month");

  const KPIS = [
    { label: "Flag State Inspections", value: "864", sub: "within 90 days", color: C.tertiary, icon: "schedule" },
    { label: "Open Deficiencies", value: "840", sub: "pending resolution", color: C.red, icon: "deficiency" },
    { label: "Open Invoices", value: "2,205", sub: "pending review", color: C.amber, icon: "requests" },
    { label: "Inspection Due", value: "132", sub: "due this quarter", color: C.accent, icon: "schedule" },
    { label: "Open Findings", value: "121", sub: "require action", color: C.purple, icon: "findings" },
  ];

  const ACTIVITY = [
    { vessel: "ELISA 1", action: "3 new deficiencies raised", time: "2h ago", type: "red", icon: "deficiency" },
    { vessel: "GENCO TIBERIUS", action: "Annual inspection completed", time: "5h ago", type: "green", icon: "check" },
    { vessel: "LMZ TITAN", action: "Inspection request submitted", time: "Yesterday", type: "blue", icon: "requests" },
    { vessel: "RALPH COFFMAN", action: "Certificate due in 30 days", time: "Yesterday", type: "amber", icon: "cert" },
    { vessel: "PACIFIC TOPAZ", action: "Audit overdue — action needed", time: "2 days ago", type: "red", icon: "deficiency" },
    { vessel: "GLORIUSHIP", action: "Schedule booking confirmed", time: "3 days ago", type: "green", icon: "check" },
  ];

  const QUICK_ACTIONS = [
    { label: "Schedule Inspection", icon: "schedule", page: "schedule", color: C.tertiary },
    { label: "Schedule ISM/MLC Audit", icon: "cert", page: "schedule", color: C.accent },
    { label: "Review Deficiencies", icon: "deficiency", page: "deficiency", color: C.red },
    { label: "View Fleet Overview", icon: "vessel", page: "vessels", color: C.teal },
  ];

  const total = BI_DATA.defByCategory.reduce((s, d) => s + d.count, 0);
  const card = {
    background: C.bg1,
    border: `1px solid ${C.b1}`,
    borderRadius: 14,
    boxShadow: C.shadowSm,
  };

  return (
    <Page>

      {/* ── Row 1: KPI Grid (2x2) + Deficiencies (Right) ── */}
      <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>

        {/* KPI Grid 2x2 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 12, width: "45%", flexShrink: 0 }}>
          {KPIS.slice(0, 4).map((k, i) => (
            <KpiCard key={k.label} className={`fade-up-${i + 1}`} {...k} />
          ))}
        </div>

        {/* Deficiencies by Category (Top Right) */}
        <div className="fade-up-2" style={{ ...card, padding: "18px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: C.t1, margin: 0 }}>Deficiencies</h2>
            <p style={{ fontSize: 13, fontWeight: 500, color: C.t3, margin: "4px 0 0", lineHeight: 1.4 }}>Breakdown of current vessel deficiencies by technical category</p>
          </div>
          <div style={{ display: "flex", gap: 24, alignItems: "center", flex: 1 }}>
            <div style={{ color: C.t1 }}>
              <DonutChart data={BI_DATA.defByCategory} size={150} />
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
              {BI_DATA.defByCategory.map((d, i) => {
                const pct = Math.round((d.count / total) * 100);
                return (
                  <div key={d.cat} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: PIE_COLORS[i], flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: C.t2, flex: 1 }}>{d.cat}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.t1 }}>{d.count}</span>
                    <span style={{ fontSize: 11.5, color: C.t3, minWidth: 30, textAlign: "right" }}>{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 2: Inspection Trend (Replacing Compliance) ── */}
      {/* <div className="fade-up-3" style={{ 
        ...card, 
        padding: "22px 24px", 
        marginBottom: 14, 
        background: `linear-gradient(135deg, ${C.bg1} 0%, ${C.bg2} 100%)`,
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.12), 0 4px 10px -5px rgba(0,0,0,0.05)",
        border: `1px solid ${C.b1}88`
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: C.t1, margin: 0 }}>Monthly Inspections</h2>
              <div style={{ display: "flex", background: C.bg3, borderRadius: 8, padding: 3, border: `1px solid ${C.b1}` }}>
                {["year", "month", "week"].map(v => (
                  <button 
                    key={v}
                    onClick={() => setDrillView(v)}
                    style={{
                      padding: "4px 12px",
                      fontSize: 10,
                      fontWeight: 700,
                      borderRadius: 6,
                      border: "none",
                      background: drillView === v ? C.bg1 : "transparent",
                      color: drillView === v ? C.accent : C.t3,
                      boxShadow: drillView === v ? C.shadowSm : "none",
                      cursor: "pointer",
                      textTransform: "capitalize",
                      transition: "all 0.2s"
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <p style={{ fontSize: 13, fontWeight: 500, color: C.t3, margin: 0 }}>Trend of inspections and audits completed across the fleet</p>
          </div>
          <div style={{ textAlign: "right", background: `${C.accent}08`, padding: "8px 14px", borderRadius: 12, border: `1px solid ${C.accent}15` }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 2 }}>{drillView} Total</div>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "flex-end", gap: 6 }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: C.accent, lineHeight: 1 }}>{BI_DATA.drillDownInspections[drillView].total}</span>
              <span style={{ fontSize: 12, color: C.green, fontWeight: 800 }}>↑ {BI_DATA.drillDownInspections[drillView].trend}</span>
            </div>
          </div>
        </div>
        
        <div style={{ height: 160 }}>
          <TrendChart 
            data={BI_DATA.drillDownInspections[drillView].data} 
            labels={BI_DATA.drillDownInspections[drillView].labels} 
            color={C.accent} 
            height={130} 
          />
        </div>
      </div> */}

      {/* ── Row 3: Recent Activity + Quick Actions ── */}
      <div style={{ display: "flex", gap: 14, alignItems: "stretch" }}>

        {/* Recent Activity — takes remaining width */}
        <div className="fade-up-4" style={{ ...card, padding: "18px 20px", flex: 1 }}>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: C.t1, margin: 0 }}>Recent Activity</h2>
            <p style={{ fontSize: 13, fontWeight: 500, color: C.t3, margin: "4px 0 0", lineHeight: 1.4 }}>Live feed of recent inspections, audits, and fleet updates</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {ACTIVITY.map((a, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "9px 0",
                borderBottom: i < ACTIVITY.length - 1 ? `1px solid ${C.b1}` : "none",
              }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: C[a.type + "Bg"], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Ic n={a.icon} s={13} c={C[a.type]} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: C.t1 }}>{a.vessel} </span>
                  <span style={{ fontSize: 12, color: C.t2 }}>{a.action}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: C[a.type] }} />
                  <span style={{ fontSize: 10.5, color: C.t3 }}>{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions — fixed width frame, 2×2 grid */}
        <div className="fade-up-5" style={{ ...card, padding: "18px 18px", width: 280, flexShrink: 0, display: "flex", flexDirection: "column" }}>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: C.t1, margin: 0 }}>Quick Actions</h2>
            <p style={{ fontSize: 13, fontWeight: 500, color: C.t3, margin: "4px 0 0", lineHeight: 1.4 }}>Shortcuts for administrative tasks</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, flex: 1 }}>
            {QUICK_ACTIONS.map(q => (
              <button key={q.label} onClick={() => go(q.page)} style={{
                display: "flex", flexDirection: "column", alignItems: "flex-start",
                gap: 10, padding: "14px 12px",
                background: `linear-gradient(140deg,${q.color}18 0%,${q.color}06 100%)`,
                border: `1px solid ${q.color}25`,
                borderRadius: 10, cursor: "pointer", textAlign: "left",
                transition: "all 0.16s", position: "relative", overflow: "hidden",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 6px 18px ${q.color}25`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ position: "absolute", right: -8, bottom: -8, width: 44, height: 44, borderRadius: "50%", background: `${q.color}10` }} />
                <div style={{ width: 28, height: 28, borderRadius: 7, background: `${q.color}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Ic n={q.icon} s={13} c={q.color} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.t1, lineHeight: 1.35 }}>{q.label}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </Page>
  );
}
