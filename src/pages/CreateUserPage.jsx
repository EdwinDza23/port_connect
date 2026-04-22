import { useState } from "react";
import { useTheme } from "../constants/ThemeContext";
import Ic from "../components/ui/Ic";
import { StatusBadge } from "../components/ui/StatusBadge";

const ROLES = ["Administrator", "Fleet Manager", "Inspector", "Auditor", "Port Officer", "Read Only"];
const DEPARTMENTS = ["Operations", "Compliance", "Safety", "Technical", "Management", "Administration"];

const EXISTING_USERS = [
  { id: 1, name: "Edwin Thomas",    email: "e.thomas@iri.com",   role: "Administrator", dept: "Management",    status: "Active",   joined: "2023-06-01" },
  { id: 2, name: "Sarah Johansson", email: "s.johansson@iri.com",role: "Fleet Manager",  dept: "Operations",    status: "Active",   joined: "2023-08-15" },
  { id: 3, name: "Ravi Gupta",      email: "r.gupta@iri.com",    role: "Inspector",      dept: "Safety",        status: "Active",   joined: "2024-01-10" },
  { id: 4, name: "Mei Chen",        email: "m.chen@iri.com",     role: "Auditor",        dept: "Compliance",    status: "Active",   joined: "2024-03-22" },
  { id: 5, name: "James Rodriguez", email: "j.rodriguez@iri.com",role: "Port Officer",   dept: "Operations",    status: "Inactive", joined: "2022-11-05" },
];

export default function CreateUserPage() {
  const { C } = useTheme();
  const [tab, setTab] = useState("create");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", role: "", dept: "", password: "" });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const canSubmit = form.firstName && form.lastName && form.email && form.role && form.dept && form.password;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ firstName: "", lastName: "", email: "", role: "", dept: "", password: "" }); }, 3000);
  };

  const inputStyle = {
    width: "100%", padding: "9px 14px", borderRadius: C.radius6,
    background: C.bg2, border: `1px solid ${C.b2}`, color: C.t1,
    fontSize: 13, outline: "none", appearance: "none",
  };

  const field = (label, key, type = "text", options = null) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: C.t3, textTransform: "uppercase", letterSpacing: 0.6 }}>{label}</label>
      <div style={{ position: "relative" }}>
        {options ? (
          <>
            <select value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...inputStyle, appearance: "none", paddingRight: 36 }}>
              <option value="">Select…</option>
              {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <Ic n="chevronDown" s={14} c={C.t3} />
            </div>
          </>
        ) : (
          <input type={type} value={form[key]} onChange={e => set(key, e.target.value)} style={inputStyle} />
        )}
      </div>
    </div>
  );

  return (
    <div style={{ padding: "8px 32px 32px 32px", animation: "fadeUp 0.3s ease" }}>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 24, background: C.bg1, padding: 4, borderRadius: C.radius12, width: "fit-content", border: `1px solid ${C.b2}` }}>
        {["create", "users"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "7px 20px", borderRadius: C.radius6, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
            background: tab === t ? C.accent : "transparent", border: "none",
            color: tab === t ? "#fff" : C.t3, transition: "all 0.15s",
          }}>{t === "create" ? "Create User" : "All Users"}</button>
        ))}
      </div>

      {tab === "create" ? (
        <div style={{ maxWidth: 680 }}>
          {submitted && (
            <div style={{
              background: C.tealBg, border: `1px solid rgba(45,212,191,0.35)`, borderRadius: C.radius12,
              padding: "14px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 10,
            }}>
              <Ic n="check" s={16} c={C.teal} />
              <span style={{ fontSize: 13, color: C.teal, fontWeight: 600 }}>User account created successfully!</span>
            </div>
          )}
          <div style={{ background: C.bg1, border: `1px solid ${C.b2}`, borderRadius: C.radius12, padding: "28px 32px" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.t2, textTransform: "uppercase", letterSpacing: 1, marginBottom: 20, borderBottom: `1px solid ${C.b1}`, paddingBottom: 12 }}>
              Account Information
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>
              {field("First Name", "firstName")}
              {field("Last Name", "lastName")}
              {field("Email Address", "email", "email")}
              {field("Password", "password", "password")}
              {field("Role", "role", "text", ROLES)}
              {field("Department", "dept", "text", DEPARTMENTS)}
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
              <button onClick={() => setForm({ firstName: "", lastName: "", email: "", role: "", dept: "", password: "" })} style={{
                padding: "10px 24px", borderRadius: C.radius12, fontSize: 13, fontWeight: 600, cursor: "pointer",
                background: "transparent", border: `1px solid ${C.b2}`, color: C.t2,
              }}>Clear</button>
              <button onClick={handleSubmit} disabled={!canSubmit} style={{
                padding: "10px 28px", borderRadius: C.radius12, fontSize: 13, fontWeight: 700, cursor: canSubmit ? "pointer" : "not-allowed",
                background: canSubmit ? C.teal : C.bg3, border: "none", color: canSubmit ? "#fff" : C.t4, transition: "all 0.15s",
              }}>Create User</button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ background: C.bg1, border: `1px solid ${C.b2}`, borderRadius: C.radius12, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 130px 140px 120px 90px", padding: "10px 20px", borderBottom: `1px solid ${C.b1}`, background: C.bg2 }}>
              {["Name", "Email", "Role", "Department", "Joined", "Status"].map(h => (
                <div key={h} style={{ fontSize: 10.5, fontWeight: 700, color: C.t4, textTransform: "uppercase", letterSpacing: 0.8 }}>{h}</div>
              ))}
            </div>
            {EXISTING_USERS.map((u, i) => (
              <div key={u.id} style={{
                display: "grid", gridTemplateColumns: "1fr 1fr 130px 140px 120px 90px",
                padding: "13px 20px", borderBottom: i < EXISTING_USERS.length - 1 ? `1px solid ${C.b1}` : "none",
                transition: "background 0.12s", cursor: "pointer",
              }}
                onMouseEnter={e => e.currentTarget.style.background = C.bg2}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: C.radius6, background: C.accentMid, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.blue }}>
                    {u.name[0]}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: C.t1 }}>{u.name}</span>
                </div>
                <div style={{ fontSize: 12.5, color: C.t2, display: "flex", alignItems: "center" }}>{u.email}</div>
                <div style={{ fontSize: 12, color: C.t2, display: "flex", alignItems: "center" }}>{u.role}</div>
                <div style={{ fontSize: 12, color: C.t2, display: "flex", alignItems: "center" }}>{u.dept}</div>
                <div style={{ fontSize: 12, color: C.t3, display: "flex", alignItems: "center" }}>{u.joined}</div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <StatusBadge status={u.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
