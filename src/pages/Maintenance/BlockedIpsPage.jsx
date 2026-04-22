import { useState, useEffect } from "react";
import { useTheme } from "../../constants/ThemeContext";
import Image from "../../components/ui/Image";
import { Btn, Page, PageHeader, Card } from "../../components/ui/primitives";
import { Table, Th, Td, TR, SearchBox } from "../../components/ui/Table";

const BLOCKED_IPS_MOCK = [
  { id: 1, ip: "192.168.1.105", reason: "Multiple failed login attempts", timestamp: "2026-04-10 10:23:45 UTC", status: "Blocked" },
  { id: 2, ip: "45.22.109.12", reason: "Suspicious API polling rate", timestamp: "2026-04-09 23:14:02 UTC", status: "Blocked" },
  { id: 3, ip: "10.0.45.201", reason: "Multiple failed login attempts", timestamp: "2026-04-08 08:45:11 UTC", status: "Blocked" },
  { id: 4, ip: "203.0.113.45", reason: "Unauthorized access attempt (Directory traversal)", timestamp: "2026-04-05 14:12:00 UTC", status: "Blocked" },
];

export default function BlockedIpsPage({ setTbActions }) {
  const { C } = useTheme();
  const [search, setSearch] = useState("");
  const [ips, setIps] = useState(BLOCKED_IPS_MOCK);

  useEffect(() => {
    // Topbar actions not required for this page
  }, [setTbActions]);

  const filtered = ips.filter(item =>
    item.ip.includes(search) ||
    item.reason.toLowerCase().includes(search.toLowerCase())
  );

  const handleUnblock = (id) => {
    setIps(prev => prev.filter(item => item.id !== id));
  };

  return (
    <Page>
      {/* <PageHeader
        title="Blocked IPs"
        subtitle="Active security bans preventing system access"
      /> */}

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", position: "relative", zIndex: 100 }}>
          <div style={{ flex: 1, maxWidth: 480, display: "flex", justifyContent: "flex-end" , position: "relative", zIndex: 100 }}>
            <SearchBox
              value={search}
              onChange={setSearch}
              placeholder="Search by IP address or reason…"
            />
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 140px)", border: `1px solid ${C.b2}`, borderRadius: C.radius8, background: C.bg1 }}>
        <Table>
          <thead>
            <tr>
              {["IP Address", "Reason for Block", "Timestamp", "Actions"].map(h => (
                <Th key={h}>{h}</Th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <TR key={item.id} even={i % 2 === 1}>
                <Td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.red, boxShadow: `0 0 8px ${C.red}` }} />
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: C.t1, fontFamily: "monospace" }}>{item.ip}</span>
                  </div>
                </Td>
                <Td style={{ fontSize: 13, color: C.t2, maxWidth: 300 }}>{item.reason}</Td>
                <Td style={{ fontSize: 12.5, color: C.t3 }}>{item.timestamp}</Td>
                <Td>
                  <button
                    onClick={() => handleUnblock(item.id)}
                    style={{
                      background: "transparent", border: "none", cursor: "pointer",
                      fontSize: 12.5, fontWeight: 600, color: C.accent, padding: "6px 12px",
                      borderRadius: C.radius6, transition: "background 0.2s"
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = C.accentMid}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    Unblock IP
                  </button>
                </Td>
              </TR>
            ))}
          </tbody>
        </Table>
        </div>
        {filtered.length === 0 && (
          <div style={{ padding: 40, textAlign: "center", color: C.t3 }}>
            <Image src="/images/table-reference.png" alt="Table reference" style={{ marginBottom: 16, opacity: 0.5, width: 32, height: 32 }} />
            <div style={{ fontSize: 14, fontWeight: 500 }}>No blocked IPs found.</div>
          </div>
        )}
      </div>
    </Page>
  );
}
