import { useTheme } from "../../constants/ThemeContext";
import Ic from "../ui/Ic";
import { Btn } from "../ui/primitives";

/**
 * Enterprise Header Component
 * 
 * Layout: | Sidebar Toggle | Page Title | Flexible Space | Page Actions | Global Utilities |
 * 
 * Props:
 * - title: Page title (string)
 * - onSidebarToggle: Callback for sidebar toggle (function)
 * - onThemeToggle: Callback for theme toggle (function)
 * - notificationCount: Number of notifications (number, optional)
 * - primaryAction: { label, icon, onClick } (object, optional)
 * - secondaryAction: { label, icon, onClick } (object, optional)
 * - isDark: Current theme state (boolean)
 */
export function EnterpriseHeader({
  title,
  onSidebarToggle,
  onThemeToggle,
  notificationCount = 0,
  primaryAction,
  secondaryAction,
  isDark = false,
}) {
  const { C } = useTheme();

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        background: C.bg1,
        borderBottom: `1px solid ${C.b2}`,
        display: "flex",
        alignItems: "center",
        paddingLeft: 20,
        paddingRight: 20,
        gap: 20,
        zIndex: 1000,
        boxShadow: `0 2px 8px rgba(0, 0, 0, ${isDark ? 0.2 : 0.06})`,
      }}
    >
      {/* Left Section: Sidebar Toggle + Page Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* Hamburger Menu */}
        <button
          onClick={onSidebarToggle}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            color: C.t2,
            transition: "all 0.15s",
            borderRadius: 6,
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = C.bg2;
            e.currentTarget.style.color = C.t1;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = C.t2;
          }}
          title="Toggle sidebar"
        >
          <Ic n="menu" s={20} />
        </button>

        {/* Page Title */}
        <h1
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: C.t1,
            margin: 0,
            whiteSpace: "nowrap",
            letterSpacing: 0.2,
          }}
        >
          {title}
        </h1>
      </div>

      {/* Flexible Space */}
      <div style={{ flex: 1 }} />

      {/* Page Actions (Primary + Secondary) */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {secondaryAction && (
          <Btn
            variant="outline"
            size="sm"
            icon={secondaryAction.icon}
            onClick={secondaryAction.onClick}
          >
            {secondaryAction.label}
          </Btn>
        )}
        {primaryAction && (
          <Btn
            variant="primary"
            size="sm"
            icon={primaryAction.icon}
            onClick={primaryAction.onClick}
          >
            {primaryAction.label}
          </Btn>
        )}
      </div>

      {/* Spacing between Actions and Utilities */}
      <div style={{ width: 28 }} />

      {/* Global Utilities */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {/* Theme Toggle */}
        <button
          onClick={onThemeToggle}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            color: C.t3,
            transition: "all 0.15s",
            borderRadius: 6,
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = C.b1;
            e.currentTarget.style.color = C.t1;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = C.t3;
          }}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <Ic n={isDark ? "sun" : "moon"} s={18} />
        </button>

        {/* Notification Bell */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 8,
              color: C.t3,
              transition: "all 0.15s",
              borderRadius: 6,
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = C.b1;
              e.currentTarget.style.color = C.t1;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = C.t3;
            }}
            title="Notifications"
          >
            <Ic n="bell" s={18} />
          </button>

          {/* Notification Badge */}
          {notificationCount > 0 && (
            <div
              style={{
                position: "absolute",
                top: 4,
                right: 4,
                background: C.red,
                color: "#fff",
                fontSize: 10,
                fontWeight: 700,
                width: 18,
                height: 18,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${C.bg1}`,
              }}
            >
              {notificationCount > 9 ? "9+" : notificationCount}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default EnterpriseHeader;
