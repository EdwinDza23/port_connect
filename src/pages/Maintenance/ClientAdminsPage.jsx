import { useState, useEffect } from "react";
import { useTheme } from "../../constants/ThemeContext";
import { useNotification } from "../../hooks/useNotification";
import Ic from "../../components/ui/Ic";
import { Btn, Page, PageHeader, Card } from "../../components/ui/primitives";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Table, Th, Td, TR, SearchBox } from "../../components/ui/Table";

const CLIENT_ADMINS = [
  { id: 1, name: "Maria Garcia", email: "m.garcia@shipping-co.com", companies: 2, vessels: 14, status: "Active" },
  { id: 2, name: "David Chen", email: "d.chen@global-fleet.net", companies: 1, vessels: 8, status: "Active" },
  { id: 3, name: "Aisha Patel", email: "apatel@nautical-ops.com", companies: 3, vessels: 42, status: "Active" },
  { id: 4, name: "Simon Roberts", email: "s.roberts@atlantic-lines.com", companies: 1, vessels: 3, status: "Inactive" },
];

const COMPANIES = [
  { id: "c1", name: "Alpha Shipping Co." },
  { id: "c2", name: "Global Fleet Management" },
  { id: "c3", name: "Nautical Operations Group" },
  { id: "c4", name: "Atlantic Container Lines" },
];

const VESSELS = [
  { id: "v1", name: "MV Atlantic Star", companyId: "c4" },
  { id: "v2", name: "SS Pacific Eagle", companyId: "c1" },
  { id: "v3", name: "MV Nordic Carrier", companyId: "c1" },
  { id: "v4", name: "MT Ocean Voyager", companyId: "c3" },
  { id: "v5", name: "SS Coral Breeze", companyId: "c2" },
  { id: "v6", name: "MV Baltic Pioneer", companyId: "c3" },
];

export default function ClientAdminsPage({ setTbActions }) {
  const { C } = useTheme();
  const notification = useNotification();
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // list, create, or edit

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [selCompanies, setSelCompanies] = useState([]);
  const [selVessels, setSelVessels] = useState([]);
  const [activeCompanyForVessels, setActiveCompanyForVessels] = useState(null);
  const [editingAdmin, setEditingAdmin] = useState(null);

  useEffect(() => {
    if (view === "list") {
      setTbActions(<Btn icon="plus" onClick={() => setView("create")}>New Client Admin</Btn>);
    } else {
      setTbActions(null);
    }
  }, [view, setTbActions]);

  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setForm({ firstName: admin.name.split(" ")[0], lastName: admin.name.split(" ")[1] || "", email: admin.email });
    setSelCompanies([]); // Reset selections
    setSelVessels([]);
    setView("edit");
  };

  const filtered = CLIENT_ADMINS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCompany = (cId) => {
    setSelCompanies(prev => {
      if (prev.includes(cId)) {
        // Deselect company and all its vessels
        setSelVessels(vPrev => vPrev.filter(vid => VESSELS.find(v => v.id === vid)?.companyId !== cId));
        return prev.filter(id => id !== cId);
      }
      return [...prev, cId];
    });
  };

  const toggleVessel = (vId) => {
    setSelVessels(prev => prev.includes(vId) ? prev.filter(id => id !== vId) : [...prev, vId]);
  };

  const toggleAllVessels = (cId) => {
    const companyVessels = VESSELS.filter(v => v.companyId === cId).map(v => v.id);
    const allSelected = companyVessels.every(vId => selVessels.includes(vId));

    setSelVessels(prev => {
      if (allSelected) {
        return prev.filter(vId => !companyVessels.includes(vId)); // Deselect all
      } else {
        const withoutCompany = prev.filter(vId => !companyVessels.includes(vId));
        return [...withoutCompany, ...companyVessels]; // Select all
      }
    });
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: C.radius6,
    background: C.bg2, border: `1px solid ${C.b2}`, color: C.t1,
    fontSize: 13, outline: "none", appearance: "none",
  };

  if (view === "create" || view === "edit") {
    return (
      <Page>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <button onClick={() => setView("list")} style={{ background: "transparent", border: `1px solid ${C.b2}`, borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.t2 }}>
            <Ic n="chevL" s={16} />
          </button>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{view === "edit" ? "Edit Client Admin" : "Create Client Admin"}</h2>
            <p style={{ fontSize: 13, color: C.t3, margin: 0 }}>{view === "edit" ? "Update client admin access permissions" : "Assign data visibility across companies and specific vessels."}</p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <Card>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Identity Profile</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>First Name</label><input placeholder="First Name" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} style={inputStyle} /></div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>Last Name</label><input placeholder="Last Name" value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} style={inputStyle} /></div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>Email Address</label><input placeholder="client@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} style={inputStyle} /></div>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ marginBottom: 32 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Available Companies</h3>
              <p style={{ fontSize: 12, color: C.t3, marginBottom: 20 }}>Select which corporate entities this user is permitted to view.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {COMPANIES.map(c => {
                  const checked = selCompanies.includes(c.id);
                  return (
                    <div
                      key={c.id} onClick={() => toggleCompany(c.id)}
                      style={{
                        border: "none", background: C.bg1,
                        borderRadius: C.radius12, cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all 0.15s"
                      }}
                    >
                      <div style={{ width: 20, height: 20, borderRadius: C.radius6, border: checked ? `1px solid ${C.accent}` : `1px solid ${C.t3}`, background: checked ? C.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {checked && <Ic n="check" s={12} c="#fff" />}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: checked ? 600 : 500, color: checked ? C.t1 : C.t2 }}>{c.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {selCompanies.length > 0 && (
              <div className="fade-up">
                <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Vessel Granularity</h3>
                <p style={{ fontSize: 12, color: C.t3, marginBottom: 20 }}>By default, all vessels in selected companies are visible. Deselect specific vessels to hide them.</p>

                <div style={{ display: "flex", border: `1px solid ${C.b1}`, borderRadius: C.radius12, height: 320, overflow: "hidden" }}>
                  {/* Left: Companies */}
                  <div style={{ width: "35%", borderRight: `1px solid ${C.b1}`, background: C.bg2, overflowY: "auto" }}>
                    <div style={{ padding: "12px 16px", fontSize: 11, fontWeight: 700, color: C.t4, textTransform: "uppercase" }}>Selected Companies</div>
                    {selCompanies.map((cId, i) => {
                      const comp = COMPANIES.find(c => c.id === cId);
                      const vCount = VESSELS.filter(v => v.companyId === cId).length;
                      const active = activeCompanyForVessels === cId || (!activeCompanyForVessels && i === 0);
                      return (
                        <div
                          key={cId} onClick={() => setActiveCompanyForVessels(cId)}
                          style={{
                            padding: "12px 16px", cursor: "pointer",
                            background: active ? C.bg1 : "transparent", borderLeft: `3px solid ${active ? C.accent : "transparent"}`
                          }}
                        >
                          <div style={{ fontSize: 13, fontWeight: 600, color: active ? C.blue : C.t2 }}>{comp?.name}</div>
                          <div style={{ fontSize: 11, color: C.t4 }}>{vCount} Vessels Available</div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Right: Vessels */}
                  <div style={{ flex: 1, background: C.bg1, overflowY: "auto" }}>
                    {(() => {
                      const activeC = activeCompanyForVessels || selCompanies[0];
                      if (!activeC) return null;

                      const cv = VESSELS.filter(v => v.companyId === activeC);
                      if (cv.length === 0) return <div style={{ padding: 20, textAlign: "center", color: C.t3, fontSize: 12 }}>No vessels found.</div>;

                      const allSelected = cv.every(v => selVessels.includes(v.id));

                      return (
                        <>
                          <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                            <div onClick={() => toggleAllVessels(activeC)} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                              <div style={{ width: 16, height: 16, borderRadius: C.radius4, border: `1px solid ${allSelected ? C.accent : C.t4}`, background: allSelected ? C.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                {allSelected && <Ic n="check" s={10} c="#fff" />}
                              </div>
                              <span style={{ fontSize: 12, fontWeight: 600, color: C.t1 }}>Select All Vessels</span>
                            </div>
                          </div>
                          {cv.map(v => {
                            const checked = selVessels.includes(v.id);
                            return (
                              <div
                                key={v.id} onClick={() => toggleVessel(v.id)}
                                style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px dashed ${C.b1}`, cursor: "pointer" }}
                              >
                                <div style={{ width: 16, height: 16, borderRadius: C.radius4, border: `1px solid ${checked ? C.accent : C.t4}`, background: checked ? C.accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                  {checked && <Ic n="check" s={10} c="#fff" />}
                                </div>
                                <span style={{ fontSize: 13, color: checked ? C.t1 : C.t3, fontWeight: checked ? 500 : 400 }}>{v.name}</span>
                              </div>
                            );
                          })}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}

            <div style={{ borderTop: `1px solid ${C.b2}`, paddingTop: 20, marginTop: selCompanies.length > 0 ? 32 : 0, display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <Btn variant="outline" onClick={() => setView("list")}>Cancel</Btn>
              <Btn style={{ background: C.blue, color: "#fff", border: "none" }} onClick={() => { notification.success(view === "edit" ? "Client Admin updated successfully!" : "Client Admin created successfully!"); setView("list"); setForm({firstName:'',lastName:'',email:''}); setSelCompanies([]); setSelVessels([]); setEditingAdmin(null); }}>{view === "edit" ? "Save Changes" : "Activate Client Admin"}</Btn>
            </div>
          </Card>
        </div>
      </Page>
    );
  }

  // --- List View ---
  return (
    <Page>
      {/* <PageHeader
        title="Client Admins"
        subtitle="Manage external identities and enforce company/vessel data visibility restrictions"
      /> */}

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ flex: 1, maxWidth: 480, display: "flex", justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
            <SearchBox
              value={search}
              onChange={setSearch}
              placeholder="Search client admins by name or email…"
            />
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 100px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
        <Table>
          <thead>
            <tr>
              {["Client Admin", "Company Access", "Vessel Access", "Status", ""].map(h => (
                <Th key={h}>{h}</Th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((u, i) => (
              <TR key={u.id} even={i % 2 === 1}>
                <Td>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: C.radius6, background: C.tealBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.teal }}>
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: C.t1 }}>{u.name}</div>
                      <div style={{ fontSize: 12, color: C.t3 }}>{u.email}</div>
                    </div>
                  </div>
                </Td>
                <Td>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{u.companies} <span style={{ fontWeight: 400, color: C.t3 }}>Entities</span></div>
                </Td>
                <Td>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>{u.vessels} <span style={{ fontWeight: 400, color: C.t3 }}>Ships</span></div>
                </Td>
                <Td>
                  <StatusBadge status={u.status} />
                </Td>
                <Td style={{ textAlign: "right" }}>
                  <Btn variant="outline" size="sm" icon="edit" onClick={() => handleEdit(u)}>Update Access</Btn>
                </Td>
              </TR>
            ))}
          </tbody>
        </Table>
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: C.t3 }}>No client admins found.</div>
        )}
      </div>
    </Page>
  );
}
