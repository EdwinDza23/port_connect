import { useState } from "react";
import { useTheme } from "../../constants/ThemeContext";
import { EnterpriseHeader } from "../../components/layout/EnterpriseHeader";
import { Card, Page } from "../../components/ui/primitives";

/**
 * EnterpriseHeader Demo Component
 * 
 * Shows all variations and use cases of the enterprise header
 */
export default function EnterpriseHeaderDemo() {
  const { C, isDark } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState(isDark);
  const [selectedExample, setSelectedExample] = useState("default");

  const examples = {
    default: {
      title: "List of Requests",
      primaryAction: null,
      secondaryAction: null,
      notificationCount: 0,
    },
    withActions: {
      title: "Inspections",
      primaryAction: {
        label: "Schedule Inspection",
        icon: "plus",
        onClick: () => alert("New inspection scheduled"),
      },
      secondaryAction: {
        label: "Declined/Cancelled",
        icon: "filter",
        onClick: () => alert("Filtering by declined status"),
      },
      notificationCount: 3,
    },
    fullFeatured: {
      title: "Dashboard Overview",
      primaryAction: {
        label: "New Request",
        icon: "plus",
        onClick: () => alert("Opening new request form"),
      },
      secondaryAction: {
        label: "History",
        icon: "clock",
        onClick: () => alert("Showing request history"),
      },
      notificationCount: 5,
    },
    auditPage: {
      title: "Audit Management",
      primaryAction: {
        label: "Schedule Audit",
        icon: "calendar",
        onClick: () => alert("Scheduling new audit"),
      },
      secondaryAction: {
        label: "Export Report",
        icon: "download",
        onClick: () => alert("Exporting audit report"),
      },
      notificationCount: 2,
    },
    certificatePage: {
      title: "Certificates",
      primaryAction: {
        label: "Upload Certificate",
        icon: "upload",
        onClick: () => alert("Opening certificate upload"),
      },
      secondaryAction: {
        label: "Expiring Soon",
        icon: "alert",
        onClick: () => alert("Showing expiring certificates"),
      },
      notificationCount: 8,
    },
  };

  const current = examples[selectedExample];

  return (
    <Page style={{ paddingTop: 80 }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: C.t1, marginBottom: 8 }}>
          Enterprise Header Component
        </h1>
        <p style={{ fontSize: 14, color: C.t3, margin: 0 }}>
          Clean, modern header for vessel inspection systems with consistent layout and behavior.
        </p>
      </div>

      {/* Live Preview */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: C.t1, marginBottom: 16 }}>
          Live Preview
        </h2>

        <Card style={{ background: C.bg2, padding: 0, overflow: "hidden" }}>
          {/* Header Preview */}
          <div style={{ background: C.bg1, border: `1px solid ${C.b2}` }}>
            <EnterpriseHeader
              title={current.title}
              onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
              onThemeToggle={() => setTheme(!theme)}
              notificationCount={current.notificationCount}
              primaryAction={current.primaryAction}
              secondaryAction={current.secondaryAction}
              isDark={theme}
            />
          </div>

          {/* Content placeholder */}
          <div style={{ padding: 24, minHeight: 300 }}>
            <p style={{ color: C.t3, fontSize: 12, fontStyle: "italic" }}>
              Header is sticky and remains fixed at the top on scroll. Click buttons and icons above
              to test functionality.
            </p>
          </div>
        </Card>
      </div>

      {/* Example Selector */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: C.t1, marginBottom: 16 }}>
          Example Configurations
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
          }}
        >
          {Object.entries(examples).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setSelectedExample(key)}
              style={{
                padding: 12,
                borderRadius: C.radius8,
                background: selectedExample === key ? C.accent : C.bg2,
                border: `1px solid ${selectedExample === key ? C.accent : C.b2}`,
                color: selectedExample === key ? "#fff" : C.t2,
                fontSize: 13,
                fontWeight: selectedExample === key ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.15s",
                textAlign: "left",
              }}
              onMouseOver={(e) => {
                if (selectedExample !== key) {
                  e.currentTarget.style.background = C.bg3;
                  e.currentTarget.style.color = C.t1;
                }
              }}
              onMouseOut={(e) => {
                if (selectedExample !== key) {
                  e.currentTarget.style.background = C.bg2;
                  e.currentTarget.style.color = C.t2;
                }
              }}
            >
              <div style={{ fontWeight: 600 }}>{config.title}</div>
              <div style={{ fontSize: 11, opacity: 0.8, marginTop: 4 }}>
                {config.primaryAction ? "Primary + Secondary" : "Basic header"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Feature Breakdown */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: C.t1, marginBottom: 16 }}>
          Layout Sections
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Card>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: C.t1, marginBottom: 10 }}>
              Left Section
            </h3>
            <div style={{ fontSize: 12, color: C.t3, lineHeight: 1.6 }}>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                <li>Hamburger menu (sidebar toggle)</li>
                <li>Page title (medium weight, 16px)</li>
                <li>Grouped with 16px gap</li>
                <li>High readability focus</li>
              </ul>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: C.t1, marginBottom: 10 }}>
              Page Actions
            </h3>
            <div style={{ fontSize: 12, color: C.t3, lineHeight: 1.6 }}>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                <li>Secondary button (outlined)</li>
                <li>Primary button (filled)</li>
                <li>10px spacing between buttons</li>
                <li>High visual prominence</li>
              </ul>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: C.t1, marginBottom: 10 }}>
              Global Utilities
            </h3>
            <div style={{ fontSize: 12, color: C.t3, lineHeight: 1.6 }}>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                <li>Theme toggle (sun/moon icon)</li>
                <li>Notification bell with badge</li>
                <li>Ghost style (minimal background)</li>
                <li>10px icon spacing</li>
              </ul>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: C.t1, marginBottom: 10 }}>
              Spacing & Sizing
            </h3>
            <div style={{ fontSize: 12, color: C.t3, lineHeight: 1.6 }}>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                <li>Header height: 64px</li>
                <li>Horizontal padding: 20px</li>
                <li>Actions-Utilities gap: 28px</li>
                <li>Sticky positioning (z-index: 1000)</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>

      {/* Props Documentation */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: C.t1, marginBottom: 16 }}>
          Props Reference
        </h2>

        <Card style={{ background: C.bg3, padding: "16px 20px" }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 12,
              color: C.t2,
              lineHeight: 1.6,
              overflowX: "auto",
              whiteSpace: "pre",
            }}
          >
            {`interface EnterpriseHeaderProps {
  title: string                         // Page title
  onSidebarToggle: () => void           // Sidebar toggle
  onThemeToggle: () => void             // Theme toggle
  notificationCount?: number            // Badge count (default: 0)
  primaryAction?: {                     // Primary button
    label: string
    icon?: string
    onClick: () => void
  }
  secondaryAction?: {                   // Secondary button
    label: string
    icon?: string
    onClick: () => void
  }
  isDark?: boolean                      // Theme state (default: false)
}`}
          </div>
        </Card>
      </div>

      {/* Usage Example */}
      <div>
        <h2 style={{ fontSize: 18, fontWeight: 600, color: C.t1, marginBottom: 16 }}>
          Quick Start
        </h2>

        <Card style={{ background: C.bg3, padding: "16px 20px" }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 12,
              color: C.t2,
              lineHeight: 1.6,
              overflowX: "auto",
              whiteSpace: "pre",
            }}
          >
            {`import { EnterpriseHeader } from
  "../../components/layout/EnterpriseHeader";

export function MyPage() {
  const [isDark, setIsDark] = useState(false);

  return (
    <>
      <EnterpriseHeader
        title="Page Title"
        onSidebarToggle={handleToggle}
        onThemeToggle={() => setIsDark(!isDark)}
        isDark={isDark}
        notificationCount={3}
        primaryAction={{
          label: "Action",
          icon: "plus",
          onClick: handleAction
        }}
      />
      {/* Page content */}
    </>
  );
}`}
          </div>
        </Card>
      </div>
    </Page>
  );
}
