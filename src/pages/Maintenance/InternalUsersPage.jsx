import { useState, useEffect } from "react";
import { useTheme } from "../../constants/ThemeContext";
import { useNotification } from "../../hooks/useNotification";
import Ic from "../../components/ui/Ic";
import { Btn, Page, PageHeader, Card } from "../../components/ui/primitives";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Table, Th, Td, TR, FilterBar, SearchBox, DropFilter } from "../../components/ui/Table";
import ColumnManager from "../../components/ui/ColumnManager";
import { useColumnVisibility } from "../../hooks/useColumnVisibility";

const ROLES = [
  { id: "Administrator", desc: "Full access to all system settings and modules." },
  { id: "Fleet Manager", desc: "Read/Write access to fleet data, view-only for settings." },
  { id: "Inspector", desc: "Read-only access to fleet, write access to inspections." },
  { id: "Auditor", desc: "Read-only access to fleet, write access to audits." },
  { id: "Port Officer", desc: "Limited access to local port data and schedules." },
  { id: "Read Only", desc: "Global read-only access. Cannot modify any records." }
];

const DEPARTMENTS = ["Operations", "Compliance", "Safety", "Technical", "Management", "Administration"];

const EXISTING_USERS = [
  { id: 1, name: "Edwin Thomas", email: "e.thomas@iri.com", role: "Administrator", dept: "Management", status: "Active", joined: "2023-06-01" },
  { id: 2, name: "Sarah Johansson", email: "s.johansson@iri.com", role: "Fleet Manager", dept: "Operations", status: "Active", joined: "2023-08-15" },
  { id: 3, name: "Ravi Gupta", email: "r.gupta@iri.com", role: "Inspector", dept: "Safety", status: "Active", joined: "2024-01-10" },
  { id: 4, name: "Mei Chen", email: "m.chen@iri.com", role: "Auditor", dept: "Compliance", status: "Active", joined: "2024-03-22" },
  { id: 5, name: "James Rodriguez", email: "j.rodriguez@iri.com", role: "Port Officer", dept: "Operations", status: "Inactive", joined: "2022-11-05" },
];

const COLUMNS = [
  { key: "userName", label: "User name", fixed: true },
  { key: "email", label: "Email Address", defaultVisible: true },
  { key: "role", label: "Role", defaultVisible: true },
  { key: "status", label: "Status", defaultVisible: true },
  { key: "edit", label: "Edit", fixed: true },
  { key: "sendLink", label: "Send link", fixed: true },
];

function Cell({ colKey, u, C, onEdit }) {
  switch (colKey) {
    case "userName": return (
      <Td>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: C.accentMid, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: C.blue }}>
            {u.name[0]}
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: C.t1 }}>{u.name}</div>
        </div>
      </Td>
    );
    case "email": return <Td style={{ fontSize: 13, color: C.t2 }}>{u.email}</Td>;
    case "role": return <Td style={{ fontSize: 13 }}>{u.role}</Td>;
    case "status": return (
      <Td>
        <StatusBadge status={u.status} />
      </Td>
    );
    case "edit": return (
      <Td>
        <button onClick={() => onEdit(u)} style={{ background: "none", border: "none", padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", color: C.blue }} onMouseEnter={e => e.target.style.color = C.accent} onMouseLeave={e => e.target.style.color = C.blue}>
          <Ic n="edit" s={16} />
        </button>
      </Td>
    );
    case "sendLink": return (
      <Td>
        <Btn variant="primary" size="sm" onClick={() => {}}>Send</Btn>
      </Td>
    );
    default: return null;
  }
}

export default function InternalUsersPage({ setTbActions }) {
  const { C } = useTheme();
  const notification = useNotification();
  const [search, setSearch] = useState("");
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isEditDrawerOpen, setEditDrawerOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", role: "" });

  const { visibility, order, setVisibility, setOrder, visibleColumns } =
    useColumnVisibility("internalusers_columns", COLUMNS);

  useEffect(() => {
    setTbActions(
      <Btn icon="plus" onClick={() => { setDrawerOpen(true); }}>
        Create User
      </Btn>
    );
  }, [setTbActions]);

  const filtered = EXISTING_USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const canCreate = form.firstName && form.lastName && form.email && form.role;

  const handleEdit = (user) => {
    setEditingUser(user);
    setForm({ firstName: user.name.split(" ")[0], lastName: user.name.split(" ")[1] || "", email: user.email, role: user.role });
    setEditDrawerOpen(true);
  };

  const handleCreate = () => {
    notification.success("User created successfully!");
    setDrawerOpen(false);
    setForm({ firstName: "", lastName: "", email: "", role: "" });
  };

  const handleEditSave = () => {
    notification.success("User updated successfully!");
    setEditDrawerOpen(false);
    setEditingUser(null);
    setForm({ firstName: "", lastName: "", email: "", role: "" });
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 9,
    background: C.bg2, border: `1px solid ${C.b2}`, color: C.t1,
    fontSize: 13, outline: "none", appearance: "none",
  };

  const field = (label, key, placeholder = "", options = null) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>{label}</label>
      <div style={{ position: "relative" }}>
        {options ? (
          <>
            <select value={form[key]} onChange={e => set(key, e.target.value)} style={{ ...inputStyle, paddingRight: 36 }}>
              <option value="">Select…</option>
              {options.map(o => <option key={typeof o === 'string' ? o : o.id} value={typeof o === 'string' ? o : o.id}>{typeof o === 'string' ? o : o.id}</option>)}
            </select>
            <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <Ic n="chevronDown" s={14} c={C.t3} />
            </div>
          </>
        ) : (
          <input type="text" placeholder={placeholder} value={form[key]} onChange={e => set(key, e.target.value)} style={inputStyle} />
        )}
      </div>
    </div>
  );

  return (
    <Page style={{ position: "relative" }}>
      {/* <PageHeader
        title="Internal Users"
        subtitle="Manage identities and operational roles across the platform"
      /> */}


      <TableContainer
        headerControls={[
          <ColumnManager
            key="col"
            columns={COLUMNS}
            visibility={visibility}
            order={order}
            onChange={setVisibility}
            onReorder={setOrder}
          />,
          <SearchBox
            key="search"
            value={search}
            onChange={setSearch}
            placeholder="Search users by name or email…"
          />,
          <PillsBar
            key="pills"
            options={["All", "Active", "Inactive"]}
            active={"All"}
            onChange={() => {}}
          />
        ]}
      >
        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 220px)", background: C.bg1, borderRadius: 12 }}>
          <Table>
            <thead>
              <tr>
                {visibleColumns.map(col => (
                  <Th key={col.key}>{col.label}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <TR key={u.id} even={i % 2 === 1}>
                  {visibleColumns.map(col => (
                    <Cell key={col.key} colKey={col.key} u={u} C={C} onEdit={handleEdit} />
                  ))}
                </TR>
              ))}
            </tbody>
          </Table>
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: C.t3 }}>No users found.</div>
        )}
      </TableContainer>

      {/* Slide-out Drawer overlay */}
      {isDrawerOpen && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", zIndex: 1000,
          display: "flex", justifyContent: "flex-end"
        }}>
          <div style={{
            width: 480, background: C.bg1, borderLeft: `1px solid ${C.b1}`, height: "100%",
            display: "flex", flexDirection: "column", animation: "slideLeft 0.3s ease"
          }}>
            {/* Drawer Header */}
            <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.b2}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Create User</h3>
                <p style={{ fontSize: 12, color: C.t3, margin: "4px 0 0" }}>Fill in all details to provision the new account</p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, borderRadius: 6, display: "flex", alignItems: "center" }}
              >
                <Ic n="close" s={20} c={C.t2} />
              </button>
            </div>

            {/* Drawer Body - Scrollable */}
            <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>

              <div className="fade-up">
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {field("First Name", "firstName", "e.g. John")}
                    {field("Last Name", "lastName", "e.g. Doe")}
                  </div>
                  {field("Email Address", "email", "john.doe@company.com")}

                  {/* Updated Role to select field */}
                  {field("App Access Role", "role", "Select role...", ROLES)}

                  {/* <div style={{ marginTop: 8, padding: "12px 16px", borderRadius: 8, background: C.bg2, border: `1px solid ${C.b2}` }}>
                    <p style={{ fontSize: 12, color: C.t3, margin: 0, lineHeight: 1.5 }}>
                      <Ic n="info" s={14} c={C.blue} style={{ marginRight: 6, verticalAlign: "middle" }} />
                      Selected role determines the modules and data permissions assigned to this user.
                    </p>
                  </div> */}
                </div>
              </div>

            </div>


            {/* Drawer Footer Actions */}
            <div style={{ padding: "16px 24px", borderTop: `1px solid ${C.b2}`, display: "flex", gap: 12, background: C.bg2 }}>
              <Btn variant="outline" onClick={() => setDrawerOpen(false)} style={{ flex: 1, textAlign: "center" }}>
                Cancel
              </Btn>
              <Btn onClick={handleCreate} disabled={!canCreate} style={{ flex: 1, background: canCreate ? C.blue : C.bg3, color: canCreate ? "#fff" : C.t4, border: "none", textAlign: "center" }}>
                Create User
              </Btn>
            </div>
          </div>
        </div>
      )}


      {/* Edit Drawer */}
      {isEditDrawerOpen && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", zIndex: 1000,
          display: "flex", justifyContent: "flex-end"
        }}>
          <div style={{
            width: 480, background: C.bg1, borderLeft: `1px solid ${C.b1}`, height: "100%",
            display: "flex", flexDirection: "column", animation: "slideLeft 0.3s ease"
          }}>
            {/* Drawer Header */}
            <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.b2}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Edit User</h3>
                <p style={{ fontSize: 12, color: C.t3, margin: "4px 0 0" }}>Update user account details</p>
              </div>
              <button
                onClick={() => setEditDrawerOpen(false)}
                style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, borderRadius: 6, display: "flex", alignItems: "center" }}
              >
                <Ic n="close" s={20} c={C.t2} />
              </button>
            </div>

            {/* Drawer Body - Scrollable */}
            <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>

              <div className="fade-up">
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {field("First Name", "firstName", "e.g. John")}
                    {field("Last Name", "lastName", "e.g. Doe")}
                  </div>
                  {field("Email Address", "email", "john.doe@company.com")}

                  {/* Updated Role to select field */}
                  {field("App Access Role", "role", "Select role...", ROLES)}

                  {/* <div style={{ marginTop: 8, padding: "12px 16px", borderRadius: 8, background: C.bg2, border: `1px solid ${C.b2}` }}>
                    <p style={{ fontSize: 12, color: C.t3, margin: 0, lineHeight: 1.5 }}>
                      <Ic n="info" s={14} c={C.blue} style={{ marginRight: 6, verticalAlign: "middle" }} />
                      Selected role determines the modules and data permissions assigned to this user.
                    </p>
                  </div> */}
                </div>
              </div>

            </div>


            {/* Drawer Footer Actions */}
            <div style={{ padding: "16px 24px", borderTop: `1px solid ${C.b2}`, display: "flex", gap: 12, background: C.bg2 }}>
              <Btn variant="outline" onClick={() => setEditDrawerOpen(false)} style={{ flex: 1, textAlign: "center" }}>
                Cancel
              </Btn>
              <Btn onClick={handleEditSave} style={{ flex: 1, background: C.blue, color: "#fff", border: "none", textAlign: "center" }}>
                Save Changes
              </Btn>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </Page>
  );
}
