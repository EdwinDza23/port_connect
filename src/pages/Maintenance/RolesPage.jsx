import { useState, useEffect } from "react";
import { useTheme } from "../../constants/ThemeContext";
import Ic from "../../components/ui/Ic";
import { Btn, Page, PageHeader, Card } from "../../components/ui/primitives";
import { Th, Td, TR, SearchBox } from "../../components/ui/Table";

const INITIAL_ROLES = [
  { id: "Administrator", users: 12, desc: "Full access to all system settings and modules.", perms: { "company_list": "full", "fleet_vessel": "full" } },
  { id: "Fleet Manager", users: 45, desc: "Read/Write access to fleet data, view-only for settings.", perms: {} },
  { id: "Inspector", users: 128, desc: "Read-only access to fleet, write access to inspections.", perms: {} },
  { id: "Auditor", users: 34, desc: "Read-only access to fleet, write access to audits.", perms: {} },
  { id: "Port Officer", users: 89, desc: "Limited access to local port data and schedules.", perms: {} },
  { id: "Read Only", users: 210, desc: "Global read-only access. Cannot modify any records.", perms: {} },
];

const FLAT_SCREENS = [
  { id: "company_list", name: "Company List" },
  { id: "fleet_vessel", name: "Fleet Overview - Vessel Details" },
  { id: "fleet_inspection", name: "Fleet Overview - Inspection" },
  { id: "fleet_deficiency", name: "Fleet Overview - Deficiency Details" },
  { id: "fleet_audit", name: "Fleet Overview - Audit" },
  { id: "fleet_findings", name: "Fleet Overview - Findings" },
  { id: "fleet_cert", name: "Fleet Overview - Certificate" },
  { id: "fleet_rmi", name: "Fleet Overview - RMI Statutory Documents" },
  { id: "submit_safety", name: "Submit Request - Safety Inspection" },
  { id: "submit_audit", name: "Submit Request - Audit/MLC Inspection" },
  { id: "submit_list", name: "Submit Request - List of Requests" }
];

function RadioButton({ checked, C }) {
  return (
    <div style={{ width: 16, height: 16, borderRadius: "50%", border: checked ? `4px solid ${C.accent}` : `1px solid ${C.b3}`, background: "transparent", transition: "all 0.15s" }} />
  );
}

export default function RolesPage({ setTbActions }) {
  const { C } = useTheme();
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [search, setSearch] = useState("");

  // mode: "EMPTY", "VIEW", "CREATE", "EDIT"
  const [mode, setMode] = useState("EMPTY");
  const [activeRole, setActiveRole] = useState(null);
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState(null); // { id: "", desc: "", perms: {} }

  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    setTbActions(
      <Btn icon="plus" onClick={onAddRole}>Add Role</Btn>
    );
  }, [setTbActions]);

  const onAddRole = () => {
    setActiveRole(null);
    setMode("CREATE");
    setStep(1);
    setDraft({ id: "", desc: "", perms: {} });
  };

  const onSelectRole = (r) => {
    setActiveRole(r);
    setMode("VIEW");
    setStep(1);
  };

  const onEditRole = () => {
    setMode("EDIT");
    setStep(1);
    setDraft(JSON.parse(JSON.stringify(activeRole))); // deep copy
  };

  const onSave = () => {
    if (mode === "CREATE") {
      const newRole = { ...draft, users: 0 };
      setRoles(prev => [newRole, ...prev]);
      setActiveRole(newRole);
      setMode("VIEW");
    } else if (mode === "EDIT") {
      setRoles(prev => prev.map(r => r.id === draft.id ? draft : r));
      setActiveRole(draft);
      setMode("VIEW");
    }
  };

  const onDeleteConfirm = () => {
    setRoles(prev => prev.filter(r => r.id !== activeRole.id));
    setActiveRole(null);
    setMode("EMPTY");
    setShowDelete(false);
  };

  const setPerm = (subId, level) => {
    setDraft(prev => {
      const perms = { ...prev.perms };
      perms[subId] = level;
      return { ...prev, perms };
    });
  };

  const filteredRoles = roles.filter(r => r.id.toLowerCase().includes(search.toLowerCase()));

  // Input styles reusable
  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: C.radius6,
    background: C.bg2, border: `1px solid ${C.b2}`, color: C.t1,
    fontSize: 13, outline: "none"
  };

  return (
    <Page style={{ position: "relative" }}>
      {/* <PageHeader
        title="Roles & Access"
        subtitle="Define static operational roles and granular screen-level permissions"
      /> */}

      <div style={{ display: "flex", gap: 24, alignItems: "stretch", height: "calc(100vh - 120px)" }}>

        {/* ─── LEFT PANEL (Role List) ──────────────────────────────────────────────────────── */}
        <div style={{ width: 340, flexShrink: 0, display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
          <div style={{ marginBottom: 12, flexShrink: 0 }}>
            <SearchBox value={search} onChange={setSearch} placeholder="Search roles..." />
          </div>
          <Card style={{ padding: 0, flex: 1, overflow: "hidden", borderBottom: "none", borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
            <div style={{ height: "100%", overflowY: "auto" }}>
              {filteredRoles.map(r => {
              const active = activeRole?.id === r.id;
              return (
                <div
                  key={r.id}
                  onClick={() => onSelectRole(r)}
                  style={{
                    padding: "16px 20px", cursor: "pointer",
                    background: active ? C.accentMid : "transparent",
                    borderLeft: active ? `4px solid ${C.accent}` : "4px solid transparent",
                    borderBottom: `1px solid ${C.b1}`, transition: "all 0.1s"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div style={{ fontSize: 13.5, fontWeight: active ? 700 : 600, color: active ? C.blue : C.t1 }}>{r.id}</div>
                  </div>
                  <div style={{ fontSize: 12, color: active ? C.blue : C.t3, opacity: active ? 0.8 : 1, lineHeight: 1.4 }}>{r.desc}</div>
                </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* ─── RIGHT PANEL ─────────────────────────────────────────────────────────────────── */}
        <div style={{ flex: 1, height: "100%", background: C.bg1, border: `1px solid ${C.b2}`, borderRadius: C.radius12, overflow: "hidden", display: "flex", flexDirection: "column" }}>

          {mode === "EMPTY" && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
              <div style={{ width: 80, height: 80, borderRadius: C.radius12, background: C.bg2, border: `1px dashed ${C.b3}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <Ic n="shield" s={32} c={C.t4} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: C.t1, margin: "0 0 8px" }}>Select a Role to Manage Settings</h3>
              <p style={{ fontSize: 13, color: C.t3, maxWidth: 300, margin: "0 auto 20px" }}>View summaries, configure permissions, or create a brand new platform role.</p>
              <Btn onClick={onAddRole} icon="plus">Create New Role</Btn>
            </div>
          )}

          {mode === "VIEW" && activeRole && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", animation: "fadeUp 0.2s ease" }}>
              {/* View Header */}
              <div style={{ padding: "20px 28px", borderBottom: `1px solid ${C.b1}`, background: C.bg2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: C.t1, margin: "0 0 6px" }}>{activeRole.id}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12, color: C.t3 }}>
                    <span>Last updated 2 days ago</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <Btn variant="outline" icon="edit" onClick={onEditRole}>Edit Role</Btn>
                  <Btn variant="outline" onClick={() => setShowDelete(true)} style={{ color: C.red, borderColor: C.b2 }}>Delete</Btn>
                </div>
              </div>

              {/* View Body */}
              <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
                <div style={{ marginBottom: 32 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Description</h4>
                  <p style={{ fontSize: 14, color: C.t1, lineHeight: 1.5, margin: 0 }}>{activeRole.desc}</p>
                </div>

                <div>
                  <h4 style={{ fontSize: 13, fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 16 }}>Permission Summary</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                    {/* Show actual permissions for granted screens */}
                    {FLAT_SCREENS.filter(screen => activeRole.perms[screen.id] && activeRole.perms[screen.id] !== "denied").map((s) => {
                      const permLevel = activeRole.perms[s.id];
                      const permText = permLevel === "full" ? "Full Access" : permLevel === "read" ? "Read Only" : "";
                      const permColor = permLevel === "full" ? C.green : permLevel === "read" ? C.blue : C.t3;
                      return (
                        <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px", borderRadius: C.radius12, border: `1px solid ${C.b1}`, background: C.bg1 }}>
                          <div style={{ width: 36, height: 36, borderRadius: C.radius12, background: `${permColor}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Ic n="check" s={16} c={permColor} />
                          </div>
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 600, color: C.t1, marginBottom: 2 }}>{s.name}</div>
                            <div style={{ fontSize: 11.5, color: permColor, fontWeight: 500 }}>{permText}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {Object.values(activeRole.perms || {}).every(p => p === "denied") && (
                    <div style={{ padding: 24, textAlign: "center", borderRadius: 12, border: `1px dashed ${C.b2}`, background: C.bg2 }}>
                      <p style={{ fontSize: 13, color: C.t3, margin: 0 }}>No permissions assigned yet</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {(mode === "CREATE" || mode === "EDIT") && draft && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", animation: "fadeUp 0.15s ease" }}>
              {/* Edit Header */}
              <div style={{ padding: "18px 28px", borderBottom: `1px solid ${C.b1}`, background: C.bg2, display: "flex", alignItems: "center", justifyContent: "space-between" , position: "relative", zIndex: 100 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: C.t1, margin: "0 0 4px" }}>
                    {mode === "CREATE" ? "Create New Role" : `Edit Role: ${draft.id}`}
                  </h3>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <div style={{ width: 80, height: 4, borderRadius: C.radius4, background: C.accent }} />
                    <div style={{ width: 80, height: 4, borderRadius: 2, background: step === 2 ? C.accent : C.b2 }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: C.t3, marginLeft: 8 }}>Setup {step} of 2</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <Btn variant="outline" onClick={() => mode === "CREATE" ? setMode("EMPTY") : setMode("VIEW")}>Cancel</Btn>
                  {step === 1 ? (
                    <Btn onClick={() => setStep(2)} disabled={!draft.id || !draft.desc}>Next: Permissions</Btn>
                  ) : (
                    <Btn onClick={onSave} style={{ background: C.teal, color: "#fff", borderColor: "transparent" }}>Save Role</Btn>
                  )}
                </div>
              </div>

              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div style={{ padding: 32, flex: 1, display: "flex", flexDirection: "column", gap: 24, animation: "fadeUp 0.2s ease" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: C.t2 }}>Role Name <span style={{ color: C.red }}>*</span></label>
                    <input
                      style={inputStyle}
                      placeholder="e.g. Senior Surveyor"
                      value={draft.id}
                      onChange={e => setDraft(d => ({ ...d, id: e.target.value }))}
                      disabled={mode === "EDIT"} // Disallow editing name for a static role? Or allow. Let's allow.
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: C.t2 }}>Description <span style={{ color: C.red }}>*</span></label>
                    <textarea
                      style={{ ...inputStyle, minHeight: 80, resize: "vertical" }}
                      placeholder="Briefly describe the purpose of this role..."
                      value={draft.desc}
                      onChange={e => setDraft(d => ({ ...d, desc: e.target.value }))}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Permissions (Core Screen) */}
              {step === 2 && (
                <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", animation: "fadeUp 0.2s ease" }}>
                  <div style={{ padding: "16px 28px", borderBottom: `1px solid ${C.b1}`, background: C.bg1, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: C.t2 }}>Set access levels for specific screens.</span>
                    <Btn variant="outline" size="sm" onClick={() => setStep(1)} icon="chevL">Back to Info</Btn>
                  </div>

                  <div style={{ flex: 1, padding: 28, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                    <div style={{ border: `1px solid ${C.b2}`, borderRadius: 12, display: "flex", flexDirection: "column", overflow: "auto", height: "100%" }}>

                      {/* Table Header mock */}
                      <div style={{ display: "flex", background: C.bg2, borderBottom: `1px solid ${C.b2}`, padding: "12px 20px", flexShrink: 0 }}>
                        <div style={{ flex: 1, fontSize: 11, fontWeight: 700, color: C.t3, textTransform: "uppercase" }}>Screen Name</div>
                        <div style={{ display: "flex", gap: 32, width: 340, justifyContent: "space-between" , position: "relative", zIndex: 100 }}>
                          {['Full Access', 'Read Only', 'Access Denied'].map(h => (
                            <div key={h} style={{ width: 90, textAlign: "center", fontSize: 10, fontWeight: 700, color: C.t3, textTransform: "uppercase" }}>{h}</div>
                          ))}
                        </div>
                      </div>

                      {/* Flat list */}
                      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", background: C.bg1 }}>
                        {FLAT_SCREENS.map((sub, sIdx) => {
                          const level = draft.perms[sub.id] || "denied";
                          return (
                            <div key={sub.id} style={{ display: "flex", padding: "14px 20px", borderBottom: sIdx < FLAT_SCREENS.length - 1 ? "1px solid " + C.b1 : "none", alignItems: "center", transition: "background 0.1s" }} className="hoverable-row">
                              <div style={{ flex: 1, fontSize: 13, fontWeight: 500, color: C.t1 }}>
                                {sub.name}
                              </div>
                              <div style={{ display: "flex", gap: 32, width: 340, justifyContent: "space-between" , position: "relative", zIndex: 100 }}>
                                {/* Full Access */}
                                <div style={{ width: 90, display: "flex", justifyContent: "center", cursor: "pointer" }} onClick={() => setPerm(sub.id, "full")}>
                                  <RadioButton checked={level === "full"} C={C} />
                                </div>
                                {/* Read Only */}
                                <div style={{ width: 90, display: "flex", justifyContent: "center", cursor: "pointer" }} onClick={() => setPerm(sub.id, "read")}>
                                  <RadioButton checked={level === "read"} C={C} />
                                </div>
                                {/* Access Denied */}
                                <div style={{ width: 90, display: "flex", justifyContent: "center", cursor: "pointer" }} onClick={() => setPerm(sub.id, "denied")}>
                                  <RadioButton checked={level === "denied"} C={C} />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ─── DELETE WARNING MODAL ──────────────────────────────────────────────────────── */}
      {showDelete && activeRole && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, animation: "fadeIn 0.2s ease" }}>
          <div style={{ width: 420, background: C.bg1, borderRadius: 16, border: `1px solid ${C.b1}`, overflow: "hidden", animation: "fadeUp 0.3s ease" }}>
            <div style={{ padding: 24, paddingBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 24, background: C.redBg, border: `4px solid ${C.bg2}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Ic n="alert" s={20} c={C.red} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: C.t1, textAlign: "center", margin: "0 0 8px" }}>Delete '{activeRole.id}' Role?</h3>
              <p style={{ fontSize: 13, color: C.t2, textAlign: "center", margin: 0, lineHeight: 1.5 }}>
                You are about to delete this role from the platform.
              </p>

              <div style={{ background: C.bg2, borderRadius: 8, padding: 16, marginTop: 24 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.t1, marginBottom: 8 }}>Impact Warning</div>
                <div style={{ fontSize: 13, color: C.red, display: "flex", alignItems: "center", gap: 8 }}>
                  <Ic n="user" s={14} c={C.red} />
                  This role is currently assigned to <strong>{activeRole.users} users</strong>.
                </div>
              </div>
            </div>

            <div style={{ padding: "16px 24px", background: C.bg2, display: "flex", gap: 12, borderTop: `1px solid ${C.b1}` }}>
              <Btn variant="outline" style={{ flex: 1 }} onClick={() => setShowDelete(false)}>Cancel</Btn>
              <Btn style={{ flex: 1, background: C.red, color: "#fff", borderColor: "transparent" }} onClick={onDeleteConfirm}>Confirm Delete</Btn>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .hoverable-row:hover { background: ${C.bg2} !important; }
      `}</style>
    </Page>
  );
}
