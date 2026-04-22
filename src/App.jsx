import { useState, useEffect } from "react";
import DashboardController from "./components/DashboardController";
import { GLOBAL_CSS, getTheme } from "./constants/tokens";
import { ThemeContext } from "./constants/ThemeContext";
import { NotificationProvider } from "./constants/NotificationContext.jsx";
import NotificationStack from "./components/ui/NotificationStack";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import DashboardPage from "./pages/DashboardPage";
import VesselsPage from "./pages/VesselsPage";
import VesselDetailPage from "./pages/VesselDetailPage";
import CompanyPage from "./pages/CompanyPage";
import RequestsPage from "./pages/RequestsPage";
import SchedulePage from "./pages/SchedulePage";
import ScheduleListPage from "./pages/ScheduleListPage";
import DeficiencyPage from "./pages/DeficiencyPage";
import FindingsPage from "./pages/FindingsPage";
import CertificatesPage from "./pages/CertificatesPage";
import StatutoryPage from "./pages/StatutoryPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import InspectionPage from "./pages/InspectionPage";
import AuditPage from "./pages/AuditPage";
import SubmitInspectionPage from "./pages/SubmitInspectionPage";

// System Control Pages
import InternalUsersPage from "./pages/Maintenance/InternalUsersPage";
import RolesPage from "./pages/Maintenance/RolesPage";
import ClientAdminsPage from "./pages/Maintenance/ClientAdminsPage";
import BlockedIpsPage from "./pages/Maintenance/BlockedIpsPage";

export default function App() {
  const [useNewUI, setUseNewUI] = useState(true);
  const [pg, setPg] = useState("dashboard");
  const [selV, setSelV] = useState(null);
  const [isDark, setIsDark] = useState(true);
  const C = getTheme(isDark);

  const [tbActions, setTbActions] = useState(null);

  // Clear actions and KPIs when switching pages
  useEffect(() => {
    setTbActions(null);
  }, [pg]);

  const go = (key) => {
    if (key !== "vesselDetail") setSelV(null);
    setPg(key);
    window.scrollTo?.(0, 0);
  };

  const selectVessel = (v) => { setSelV(v); setPg("vesselDetail"); };
  const backFromVessel = () => { setPg("fleet"); setSelV(null); };

  const [sbCol, setSbCol] = useState(false);

  const renderPage = () => {
    const props = { go, setTbActions };
    switch (pg) {
      case "dashboard": return <DashboardPage {...props} />;
      case "fleet":
      case "vessels": return <VesselsPage {...props} onSelect={selectVessel} />;
      case "vesselDetail": return selV ? <VesselDetailPage {...props} vessel={selV} /> : <VesselsPage {...props} onSelect={selectVessel} />;
      case "company": return <CompanyPage {...props} />;
      // Submit Request children
      case "submitInspection": return <SubmitInspectionPage {...props} />;
      case "requests": return <RequestsPage {...props} />;
      // Fleet children
      case "inspection": return <InspectionPage {...props} />;
      case "deficiency": return <DeficiencyPage {...props} />;
      case "audit": return <AuditPage {...props} />;
      case "findings": return <FindingsPage {...props} />;
      case "certificates": return <CertificatesPage {...props} />;
      case "statutory": return <StatutoryPage {...props} />;
      // Other
      case "schedule": return <SchedulePage {...props} />;
      case "scheduleList": return <ScheduleListPage {...props} />;
      case "analytics": return <AnalyticsPage {...props} />;
      // System Control children
      case "internalUsers": return <InternalUsersPage {...props} />;
      case "roles": return <RolesPage {...props} />;
      case "clientAdmins": return <ClientAdminsPage {...props} />;
      case "blockedIps": return <BlockedIpsPage {...props} />;
      default: return <DashboardPage {...props} />;
    }
  };

  // Show old dashboard screenshot until user switches to new UI
  if (!useNewUI) {
    return <DashboardController onSwitch={() => setUseNewUI(true)} />;
  }

  return (
    <NotificationProvider>
      <ThemeContext.Provider value={{ C, isDark }}>
        <style>{GLOBAL_CSS}</style>
        <NotificationStack />
        <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: C.bg0, color: C.t1, transition: "background 0.2s, color 0.2s" }}>
          <Sidebar pg={pg} go={go} collapsed={sbCol} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: C.bg0 }}>
            <Topbar
              pg={pg}
              back={backFromVessel}
              isDark={isDark}
              toggleTheme={() => setIsDark(d => !d)}
              toggleSidebar={() => setSbCol(!sbCol)}
              collapsed={sbCol}
              titleOverride={pg === "vesselDetail" ? selV?.name : null}
              actions={tbActions}
            />
            <div style={{ flex: 1, overflow: "auto", scrollBehavior: "smooth" }} className="main-content-scroll">
              {renderPage()}
            </div>
          </div>
        </div>
      </ThemeContext.Provider>
    </NotificationProvider>
  );
}
