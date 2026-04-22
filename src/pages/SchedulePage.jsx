import { useState } from "react";
import { useTheme } from "../constants/ThemeContext";
import { VESSELS } from "../data/mockData";
import { Card, Btn, Input, Page, PageHeader } from "../components/ui/primitives";
import Ic from "../components/ui/Ic";

const STEPS = ["Vessel", "Inspection Type", "Schedule & Location", "Contact Info", "Review"];

export default function SchedulePage({ onBack, go }) {
  const { C } = useTheme();
  const [step, setStep] = useState(0);
  const [itype, setItype] = useState("safety");
  const [form, setForm] = useState({});
  const sf = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const stepContent = [
    <div key="0" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
      <Input label="Vessel Name" required placeholder="Search vessel..." value={form.vname} onChange={v => sf("vname", v)} options={VESSELS.map(v => v.name)} />
      <Input label="Vessel IMO No." required placeholder="Auto-filled" value={form.vimo} onChange={v => sf("vimo", v)} />
      <Input label="Official No." required placeholder="Auto-filled" value={form.von} onChange={v => sf("von", v)} />
    </div>,

    <div key="1" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <p style={{ fontSize: 13, fontWeight: 600, color: C.t3, marginBottom: 10, letterSpacing: 0.2 }}>
          Inspection Category <span style={{ color: C.red, marginLeft: 2 }}>*</span>
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { k: "safety", l: "Schedule Inspection",    ic: "schedule", d: "Flag State annual, semi-annual, and special inspections" },
            { k: "audit",  l: "Audit / MLC Inspection",ic: "cert",    d: "ISM, ISPS, and MLC compliance audits" },
          ].map(opt => (
            <button key={opt.k} onClick={() => setItype(opt.k)} style={{
              padding: "16px 18px", borderRadius: C.radius12,
              border: itype === opt.k ? `1.5px solid ${C.accent}` : `1px solid ${C.b2}`,
              background: itype === opt.k ? C.accentMid : C.bg3,
              cursor: "pointer", textAlign: "left", transition: "all 0.15s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <Ic n={opt.ic} s={17} c={itype === opt.k ? C.blue : C.t3} />
                <span style={{ fontSize: 14, fontWeight: 700, color: itype === opt.k ? C.t1 : C.t2 }}>{opt.l}</span>
              </div>
              <p style={{ fontSize: 12, color: C.t3, margin: 0 }}>{opt.d}</p>
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
        <Input label={itype === "audit" ? "Audit/MLC Type" : "Inspection Type"} required placeholder="Select type..."
          value={form.itype} onChange={v => sf("itype", v)}
          options={itype === "audit" ? ["ISM - Initial","ISM - Intermediate","MLC - Initial","MLC - Intermediate","ISPS - Initial"] : ["Annual","Semi-Annual","Special","Follow-up"]} />
        <Input label="Country" required placeholder="Select country..." value={form.country} onChange={v => sf("country", v)}
          options={["Netherlands","Singapore","United States","Albania","Antigua and Barbuda","Greece","Germany"]} />
        <Input label="Port" required placeholder="Select port..." value={form.port} onChange={v => sf("port", v)}
          options={["Rotterdam","Singapore","New York","Durazzo","St. John's","Piraeus","Hamburg"]} />
      </div>
    </div>,

    <div key="2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
      <Input label="Est. Date of Arrival"         required type="date" value={form.eta}      onChange={v => sf("eta", v)} />
      <Input label="Preferred Date of Attendnce" required type="date" value={form.pref}     onChange={v => sf("pref", v)} />
      <Input label="Est. Date of Departure"                type="date" value={form.etd}      onChange={v => sf("etd", v)} />
      <Input label="Est. Date of Berthing"                 type="date" value={form.etb}      onChange={v => sf("etb", v)} />
      <Input label="Berth / Terminal / Anchorage" placeholder="Select berth..." value={form.berth} onChange={v => sf("berth", v)}
        options={["Berth 1","Terminal A","Terminal B","Anchorage Point","Outer Anchorage"]} />
      <Input label="Comments" placeholder="Optional remarks..." value={form.comments} onChange={v => sf("comments", v)} />
    </div>,

    <div key="3" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <p style={{ fontSize: 13, fontWeight: 600, color: C.t3, marginBottom: 14, letterSpacing: 0.2 }}>Port Agent</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
          <Input label="Port Agent Name"  required placeholder="Full name"          value={form.an} onChange={v => sf("an", v)} />
          <Input label="Port Agent Phone" required placeholder="+1 (555) 000-0000"  type="tel"   value={form.ap} onChange={v => sf("ap", v)} />
          <Input label="Port Agent Email" required placeholder="agent@port.com"     type="email" value={form.ae} onChange={v => sf("ae", v)} />
        </div>
      </div>
      {itype === "audit" && (
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: C.t3, marginBottom: 14, letterSpacing: 0.2 }}>Billing Contact</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
            <Input label="Billing Name"  required placeholder="Full name"              value={form.bn} onChange={v => sf("bn", v)} />
            <Input label="Billing Phone" required placeholder="+1 (555) 000-0000" type="tel"   value={form.bp} onChange={v => sf("bp", v)} />
            <Input label="Billing Email" required placeholder="billing@company.com" type="email" value={form.be} onChange={v => sf("be", v)} />
          </div>
        </div>
      )}
    </div>,

    <div key="4">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { title: "Vessel Details",     fields: [["Vessel Name", form.vname || "—"],["IMO No.", form.vimo || "—"],["Official No.", form.von || "—"]] },
          { title: "Inspection Details", fields: [["Type", itype === "audit" ? "Audit/MLC" : "Safety Inspection"],["Sub-Type", form.itype || "—"],["Country · Port", `${form.country || "—"} · ${form.port || "—"}`]] },
          { title: "Schedule",           fields: [["Arrival", form.eta || "—"],["Preferred Date", form.pref || "—"],["Departure", form.etd || "—"]] },
          { title: "Contact",            fields: [["Agent Name", form.an || "—"],["Agent Phone", form.ap || "—"],["Agent Email", form.ae || "—"]] },
        ].map(sec => (
          <Card key={sec.title} style={{ background: C.bg3 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: C.t3, marginBottom: 12, letterSpacing: 0.2 }}>{sec.title}</p>
            {sec.fields.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${C.b1}` }}>
                <span style={{ fontSize: 12.5, color: C.t3 }}>{k}</span>
                <span style={{ fontSize: 12.5, color: C.t1, fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </div>,
  ];

  return (
    <Page>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: `1px solid ${C.b1}`, background: C.bg1 }}>
        <button onClick={() => { if (onBack) onBack(); else go("inspection"); }} style={{ background: "none", border: "none", padding: 8, cursor: "pointer", borderRadius: C.radius8, display: "flex", alignItems: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.t1} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <span style={{ fontSize: 16, fontWeight: 600, color: C.t1 }}>Schedule {itype === "safety" ? "Inspection" : "Audit / MLC Inspection"}</span>
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 30 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: i <= step ? "pointer" : "default" }} onClick={() => i <= step && setStep(i)}>
              <div style={{
                width: 36, height: 36, borderRadius: C.radius12,
                background: i < step ? C.green : i === step ? C.accent : C.bg4,
                border: i === step ? `2px solid ${C.accent}66` : "2px solid transparent",
                boxShadow: i === step ? `0 0 16px ${C.accentGlow}` : "none",
                display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s",
              }}>
                {i < step ? <Ic n="check" s={15} c="#fff" /> : <span style={{ color: i === step ? "#fff" : C.t4, fontSize: 13, fontWeight: 700 }}>{i + 1}</span>}
              </div>
              <span style={{ fontSize: 11.5, fontWeight: i === step ? 700 : 400, color: i === step ? C.blue : i < step ? C.green : C.t4, whiteSpace: "nowrap" }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ flex: 1, height: 1.5, background: i < step ? C.green : C.b2, margin: "0 8px", marginBottom: 20, transition: "all 0.2s" }} />
            )}
          </div>
        ))}
      </div>

      <Card style={{ marginBottom: 20 }}>
        <div style={{ borderBottom: `1px solid ${C.b1}`, paddingBottom: 16, marginBottom: 22 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: C.t1, margin: 0 }}>
            Step {step + 1} of {STEPS.length}: <span style={{ color: C.blue }}>{STEPS[step]}</span>
          </p>
        </div>
        {stepContent[step]}
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between" , position: "relative", zIndex: 100 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="ghost" onClick={() => setForm({})}>Clear</Btn>
          {step < STEPS.length - 1
            ? <Btn onClick={() => setStep(s => Math.min(STEPS.length - 1, s + 1))}>Continue →</Btn>
            : <Btn variant="success" icon="check" onClick={() => {}}>Submit Request</Btn>}
        </div>
        <button disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))} style={{ background: "none", border: "none", padding: 0, cursor: step === 0 ? "default" : "pointer", opacity: step === 0 ? 0.5 : 1, display: "flex", alignItems: "center" }}>
          <Ic n="arrowLeft" s={20} c={C.t3} />
        </button>
      </div>
    </Page>
  );
}
