import { useContext } from "react";
import { NotificationContext } from "../../constants/NotificationContext.jsx";
import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";

export default function NotificationStack() {
  const { C } = useTheme();
  const { notifications, removeNotification } = useContext(NotificationContext);

  const getColors = (type) => {
    switch (type) {
      case "success":
        return { bg: "#22C55E", border: "#16A34A", text: "#ffffff", icon: "check" };
      case "error":
        return { bg: "#EF4444", border: "#DC2626", text: "#ffffff", icon: "x" };
      case "warning":
        return { bg: "#F59E0B", border: "#D97706", text: "#ffffff", icon: "alert" };
      case "info":
      default:
        return { bg: "#3985C6", border: "#2E6A9E", text: "#ffffff", icon: "info" };
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 20,
      right: 20,
      zIndex: 999999,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      pointerEvents: "none",
    }}>
      {notifications.map((n) => {
        const colors = getColors(n.type);
        return (
          <div
            key={n.id}
            style={{
              background: colors.bg,
              border: `2px solid ${colors.border}`,
              borderRadius: 10,
              padding: "14px 18px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              minWidth: 320,
              maxWidth: 420,
              boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
              animation: "slideIn 0.3s ease",
              pointerEvents: "auto",
            }}
          >
            <Ic n={colors.icon} s={20} c={colors.text} />
            <div style={{
              fontSize: 14,
              color: colors.text,
              fontWeight: 600,
              flex: 1,
              lineHeight: 1.4,
            }}>
              {n.message}
            </div>
            <button
              onClick={() => removeNotification(n.id)}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: 0,
                display: "flex",
                alignItems: "center",
                color: colors.text,
                opacity: 0.6,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => e.target.style.opacity = "1"}
              onMouseLeave={(e) => e.target.style.opacity = "0.6"}
            >
              <Ic n="close" s={16} c={colors.text} />
            </button>
          </div>
        );
      })}

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
