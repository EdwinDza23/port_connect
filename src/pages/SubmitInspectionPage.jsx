import { useState, useEffect } from "react";
import { useTheme } from "../constants/ThemeContext";
import Ic from "../components/ui/Ic";
import { Page, Btn } from "../components/ui/primitives";

const VESSEL_DATA = {
  "MV Atlantic Star": { imo: "9123456", on: "12345" },
  "SS Pacific Eagle": { imo: "8234567", on: "23456" },
  "MV Nordic Carrier": { imo: "9345678", on: "34567" },
  "MT Ocean Voyager": { imo: "9456789", on: "45678" }
};
const VESSELS = Object.keys(VESSEL_DATA);
const PORTS = ["Panama City", "Rotterdam", "Singapore", "Dubai", "Lagos", "Hamburg", "Antwerp", "Houston"];
const COUNTRIES = ["USA", "Netherlands", "Singapore", "UAE", "Nigeria", "Germany", "Belgium"];
const AUDIT_TYPES = ["ISM Internal", "ISPS Internal", "MLC Compliance", "ISO 9001", "Flag State Audit"];
const INSPECTION_TYPES = ["Routine Safety", "Special Inspection", "Pre-PSC Check", "Annual Flag State"];

const INITIAL_FORM = {
  vessel: "",
  imo: "",
  on: "",
  subType: "", 
  country: "",
  port: "",
  eta: "",
  preferredDate: "",
  etd: "",
  etb: "",
  berth: "",
  comments: "",
  agentName: "",
  agentPhone: "",
  agentEmail: "",
  billingName: "",
  billingPhone: "",
  billingEmail: "",
};

export default function SubmitInspectionPage({ go }) {
  const { C } = useTheme();
  
  // State: null (selection), 'Safety', 'Audit'
  const [inspectionType, setInspectionType] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  // Auto-fill imo/on when vessel changes
  useEffect(() => {
    if (form.vessel && VESSEL_DATA[form.vessel]) {
      setForm(f => ({ ...f, imo: VESSEL_DATA[form.vessel].imo, on: VESSEL_DATA[form.vessel].on }));
    } else {
      setForm(f => ({ ...f, imo: "", on: "" }));
    }
  }, [form.vessel]);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: false }));
  };

  const validate = () => {
    const errs = {};
    const req = [
      "vessel", "subType", "country", "port", "eta", "preferredDate", 
      "agentName", "agentPhone", "agentEmail"
    ];
    if (inspectionType === "Audit") {
      req.push("billingName", "billingPhone", "billingEmail"); 
    }

    req.forEach(k => {
      if (!form[k]) errs[k] = true;
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted("submitted");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => { 
      setSubmitted(false); 
      setForm(INITIAL_FORM); 
      setInspectionType(null);
      go("requests");
    }, 2000);
  };
  
  const handleSaveDraft = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSubmitted("draft");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => setSubmitted(false), 3000);
    }, 600);
  };

  const renderSelection = () => (
    <div style={{ maxWidth: 860, margin: "0 auto", animation: "fadeUp 0.3s ease", display: "flex", flexDirection: "column", gap: 30, marginTop: 40, alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: C.t1, marginBottom: 8 }}>Select Request Type</h2>
        <p style={{ color: C.t3, fontSize: 14 }}>Choose the type of inspection or audit you wish to schedule.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%" }}>
        <button
          onClick={() => setInspectionType("Safety")}
          style={{
            ...cardBtnStyle(C),
            border: `1px solid ${C.bAccent}`,
          }}
          onMouseOver={(e) => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = "translateY(-4px)"; }}
          onMouseOut={(e) => { e.currentTarget.style.borderColor = C.bAccent; e.currentTarget.style.transform = "none"; }}
        >
          <div style={{ width: 56, height: 56, borderRadius: C.radius12, background: C.blueBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <Ic n="schedule" s={28} c={C.blue} />
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.t1, marginBottom: 6 }}>Schedule Inspection</h3>
          <p style={{ fontSize: 13, color: C.t3, lineHeight: 1.5, textAlign: "left" }}>
            Schedule an upcoming routine or special inspection. Covers standard vessel compliance and priority scheduling.
          </p>
        </button>

        <button
          onClick={() => setInspectionType("Audit")}
          style={{
            ...cardBtnStyle(C),
            border: `1px solid rgba(139, 92, 246, 0.25)`,
          }}
          onMouseOver={(e) => { e.currentTarget.style.borderColor = C.purple; e.currentTarget.style.transform = "translateY(-4px)"; }}
          onMouseOut={(e) => { e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.25)"; e.currentTarget.style.transform = "none"; }}
        >
          <div style={{ width: 56, height: 56, borderRadius: C.radius12, background: C.purpleBg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <Ic n="cert" s={28} c={C.purple} />
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: C.t1, marginBottom: 6 }}>Audit / MLC Inspection</h3>
          <p style={{ fontSize: 13, color: C.t3, lineHeight: 1.5, textAlign: "left" }}>
            Request an ISM, ISPS, MLC compliance, or Flag State audit. Includes scope definition and lead auditor assignment.
          </p>
        </button>
      </div>
    </div>
  );

  const field = (label, key, type = "text", options = null, readOnly = false, placeholder = "") => (
    <div key={key} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: errors[key] ? C.red : C.t1 }}>
        {label} {!readOnly && <span style={{ color: C.red, marginLeft: 2 }}>*</span>}
      </label>
      <div style={{ position: "relative", width: "100%" }}>
        {options ? (
          <>
            <select 
              value={form[key]} 
              onChange={e => set(key, e.target.value)} 
              style={{...inputStyle(C), borderColor: errors[key] ? C.red : C.b2, paddingRight: 36, backgroundColor: readOnly ? C.bg3 : C.bg1 }}
              disabled={readOnly}
            >
              <option value="">Select…</option>
              {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <Ic n="chevronDown" s={14} c={C.t3} />
            </div>
          </>
        ) : type === "textarea" ? (
          <textarea
            rows={3} 
            value={form[key]} 
            onChange={e => set(key, e.target.value)} 
            style={{ ...inputStyle(C), borderColor: errors[key] ? C.red : C.b2, height: "auto", resize: "vertical", padding: "12px 14px" }}
            placeholder={placeholder}
          />
        ) : (
          <input 
            type={type} 
            value={form[key]} 
            onChange={e => set(key, e.target.value)} 
            style={{
              ...inputStyle(C), 
              borderColor: errors[key] ? C.red : C.b2, 
              backgroundColor: readOnly ? C.bg2 : C.bg1,
              color: readOnly ? C.t3 : C.t1
            }} 
            placeholder={placeholder}
            readOnly={readOnly} 
          />
        )}
      </div>
      {errors[key] && <div style={{ fontSize: 11, color: C.red, fontWeight: 500, marginTop: 2 }}>Required field missing</div>}
    </div>
  );

  const sectionHeader = (title, icon) => (
    <div style={{ 
      display: "flex", alignItems: "center", gap: 10,
      fontSize: 14, fontWeight: 700, color: C.t1, textTransform: "uppercase", letterSpacing: 1, 
      marginBottom: 24, marginTop: 40
    }}>
      <div style={{ width: 28, height: 28, borderRadius: C.radius6, background: C.bg3, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Ic n={icon} s={16} c={C.t2} />
      </div>
      {title}
    </div>
  );

  const sectionLabel = (title) => (
    <h4 style={{ fontSize: 13, fontWeight: 600, color: C.t3, margin: "0 0 -12px 0", letterSpacing: 0.2 }}>
      {title}
    </h4>
  );

  const renderForm = () => (
    <div style={{ paddingBottom: 100, animation: "fadeUp 0.3s ease" }}>
      
      {/* Header and Back Button */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button 
            onClick={() => setInspectionType(null)} 
            style={{ 
              background: "none", border: "none", padding: 0,
              cursor: "pointer", display: "flex", alignItems: "center", transition: "all 0.2s"
            }}
          >
            <Ic n="arrowLeft" s={20} c={C.t3} />
          </button>
          
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: C.t1 }}>
              {inspectionType === "Safety" ? "Schedule Inspection" : "Schedule Audit / MLC Inspection"}
            </h2>
          </div>
        </div>
      </div>

      {submitted === "draft" && (
        <div style={{ background: C.blueBg, border: `1px solid rgba(59,130,246,0.35)`, borderRadius: C.radius12, padding: "14px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
          <Ic n="check" s={16} c={C.blue} />
          <span style={{ fontSize: 13, color: C.blue, fontWeight: 600 }}>Draft saved successfully.</span>
        </div>
      )}

      {submitted === "submitted" && (
        <div style={{ background: C.greenBg, border: `1px solid rgba(34,211,164,0.35)`, borderRadius: C.radius12, padding: "14px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
          <Ic n="check" s={16} c={C.green} />
          <span style={{ fontSize: 13, color: C.green, fontWeight: 600 }}>Request submitted successfully! Redirecting...</span>
        </div>
      )}

      {/* Modern Seamless Form Layout */}
      <div style={{ background: C.bg1, borderRadius: C.radius12, border: `1px solid ${C.b2}`, padding: "20px 24px", boxShadow: `0 4px 20px -10px rgba(0,0,0,0.08)` }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", rowGap: 16, columnGap: 20 }}>
          
          {/* <div style={{ gridColumn: "span 4" }}>{sectionLabel("Vessel & Region Requirements")}</div> */}
          {field("Vessel Name", "vessel", "text", VESSELS)}
          {field("Vessel IMO No.", "imo", "text", null, true, "Auto-filled")}
          {field("Official No.", "on", "text", null, true, "Auto-filled")}
          {inspectionType === "Safety" 
            ? field("Inspection Type", "subType", "text", INSPECTION_TYPES)
            : field("Audit/MLC Inspection Type", "subType", "text", AUDIT_TYPES)
          }

          {field("Country", "country", "text", COUNTRIES)}
          {field("Port", "port", "text", PORTS)}
          {field("Estimated Date of Arrival", "eta", "date")}
          {field("Preferred Date of Attendance", "preferredDate", "date")}

          {/* <div style={{ gridColumn: "span 4", marginTop: 8 }}>{sectionLabel("Operational Scheduling")}</div> */}

          {field("Estimated Date of Departure", "etd", "date", null, false)}
          {field("Estimated Date of Berthing", "etb", "date", null, false)}
          {field("Berth / Terminal / Anchorage", "berth", "text", null, false, "Enter detailed location")}
          {field("Comments", "comments", "text", null, false, "Any special requests or context")}

          {/* <div style={{ gridColumn: "span 4", marginTop: 8 }}>{sectionLabel(inspectionType === "Audit" ? "Contact & Billing Information" : "Contact Information")}</div> */}
          
          {field("Port Agent Name", "agentName", "text", null, false, "Agent full name")}
          {field("Port Agent Phone", "agentPhone", "tel", null, false, "+1")}
          {field("Port Agent Email", "agentEmail", "email", null, false, "agent@example.com")}

          {inspectionType === "Audit" && (
            <>
              {field("Billing Contact Name", "billingName", "text", null, false, "Contact name")}
              {field("Billing Contact Phone", "billingPhone", "tel", null, false, "+1")}
              {field("Billing Contact Email", "billingEmail", "email", null, false, "billing@example.com")}
            </>
          )}

        </div>

      </div>

      {/* Sticky Footer */}
      <div style={{
        position: "fixed", bottom: 0, left: 240 /* Sidebar width */, right: 0, 
        background: C.bgGlass, backdropFilter: C.glass,
        borderTop: `1px solid ${C.b1}`, padding: "16px 32px",
        display: "flex", justifyContent: "flex-end", gap: 12, alignItems: "center", zIndex: 10
      }}>
        <button onClick={() => setForm(INITIAL_FORM)} style={{
          padding: "10px 24px", borderRadius: C.radius12, fontSize: 13, fontWeight: 600, cursor: "pointer",
          background: "transparent", border: `1px solid transparent`, color: C.t2, transition: "all 0.15s",
        }} onMouseOver={e => e.currentTarget.style.background = C.b1} onMouseOut={e => e.currentTarget.style.background = "transparent"}>
          Clear Form
        </button>
        <button onClick={handleSaveDraft} disabled={saving} style={{
          padding: "10px 24px", borderRadius: C.radius12, fontSize: 13, fontWeight: 600, cursor: "pointer",
          background: C.bg2, border: `1px solid ${C.b2}`, color: C.t1, transition: "all 0.15s", display: "flex", alignItems: "center", gap: 8
        }} onMouseOver={e => e.currentTarget.style.borderColor = C.accent} onMouseOut={e => e.currentTarget.style.borderColor = C.b2}>
          {saving ? <span style={{ animation: "pulse 1s infinite" }}>Saving...</span> : "Save as Draft"}
        </button>
        <button onClick={handleSubmit} style={{
          padding: "10px 28px", borderRadius: C.radius12, fontSize: 13, fontWeight: 700, cursor: "pointer",
          background: inspectionType === "Audit" ? C.purple : C.accent, border: "none", color: "#fff", transition: "all 0.15s",
          boxShadow: `0 4px 12px ${inspectionType === "Audit" ? "rgba(139, 92, 246, 0.3)" : "rgba(60, 80, 224, 0.3)"}`,
        }} onMouseOver={e => e.currentTarget.style.transform = "translateY(-1px)"} onMouseOut={e => e.currentTarget.style.transform = "none"}>
          Submit Request
        </button>
      </div>

    </div>
  );

  return (
    <Page>
      <div style={{ padding: "0 16px", width: "100%", margin: "0 auto" }}>
        {inspectionType === null ? renderSelection() : renderForm()}
      </div>
    </Page>
  );
}

const inputStyle = (C) => ({
  width: "100%", padding: "10px 14px", borderRadius: C.radius6,
  backgroundColor: C.bg1, border: `1px solid ${C.b2}`, color: C.t1,
  fontSize: 13, outline: "none", appearance: "none", transition: "border 0.2s"
});

const cardBtnStyle = (C) => ({
  background: C.bg1,
  padding: "32px 28px",
  borderRadius: C.radius12,
  cursor: "pointer",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
  boxShadow: `0 4px 12px -4px rgba(0,0,0,0.1)`,
  textAlign: "left"
});
