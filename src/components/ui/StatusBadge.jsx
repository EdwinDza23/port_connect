import { useTheme } from "../../constants/ThemeContext";

/**
 * Standardized Status Badge Component
 * Used across the entire application for consistent status display
 * 
 * Props:
 * - status: The status value (string)
 * - small: Whether to use small size (optional)
 */

// Status color mapping - centralized for easy updates
const getStatusColors = (C, status) => {
  const statusMap = {
    // User/Admin status
    "Active": { color: C.green, bg: C.greenBg, border: "rgba(34,211,164,0.25)" },
    "Inactive": { color: C.t3, bg: C.bg3, border: C.b2 },
    
    // Certificate status
    "Valid": { color: C.green, bg: C.greenBg, border: "rgba(34,211,164,0.25)" },
    "Due Soon": { color: C.amber, bg: C.amberBg, border: "rgba(245,166,35,0.25)" },
    "Expired": { color: C.red, bg: C.redBg, border: "rgba(255,77,106,0.25)" },
    
    // Audit/Inspection status
    "Pending": { color: C.amber, bg: C.amberBg, border: "rgba(245,166,35,0.25)" },
    "Cost Pending": { color: "#F97316", bg: "rgba(249,115,22,0.12)", border: "rgba(249,115,22,0.25)" },
    "Approved": { color: C.green, bg: C.greenBg, border: "rgba(34,211,164,0.25)" },
    
    // Deficiency status
    "OPEN": { color: "#FF4D6A", bg: "rgba(255,77,106,0.1)", border: "rgba(255,77,106,0.25)" },
    "CLOSED": { color: C.green, bg: C.greenBg, border: "rgba(34,211,164,0.25)" },
    
    // Finding/Non-conformity status
    "Open": { color: C.red, bg: C.redBg, border: "rgba(255,77,106,0.25)" },
    "PLAN ACCEPTED": { color: C.green, bg: C.greenBg, border: "rgba(34,211,164,0.25)" },
    "DOWNGRADED": { color: C.amber, bg: C.amberBg, border: "rgba(245,166,35,0.25)" },
    "DOWNGRADED (COMPLIANCE RESTORED)": { color: C.blue, bg: C.blueBg, border: "rgba(77,184,255,0.25)" },
    "COMPLIANCE RESTORED": { color: C.blue, bg: C.blueBg, border: "rgba(77,184,255,0.25)" },
    
    // Request/Inspection status
    "Pending Approval": { color: C.amber, bg: C.amberBg, border: "rgba(245,166,35,0.25)" },
    "Pending Cost Approval": { color: "#EAD637", bg: "rgba(234,214,55,0.12)", border: "rgba(234,214,55,0.25)" },
    "Completed": { color: C.green, bg: C.greenBg, border: "rgba(34,211,164,0.25)" },
    "In Progress": { color: C.amber, bg: C.amberBg, border: "rgba(245,166,35,0.25)" },
    "Scheduled": { color: C.blue, bg: C.blueBg, border: "rgba(77,184,255,0.25)" },
    
    // Audit status
    "Overdue": { color: C.red, bg: C.redBg, border: "rgba(255,77,106,0.25)" },
    "Upcoming": { color: C.blue, bg: C.blueBg, border: "rgba(77,184,255,0.25)" },
    
    // Fallback
    "Draft": { color: C.t3, bg: C.bg3, border: C.b2 },
  };

  return statusMap[status] || { color: C.t3, bg: C.bg3, border: C.b2 };
};

export function StatusBadge({ status, small = false }) {
  const { C } = useTheme();
  
  if (!status) return null;

  const styles = getStatusColors(C, status);

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: small ? "2px 9px" : "3px 10px",
        borderRadius: 20,
        fontSize: small ? 10.5 : 11,
        fontWeight: 600,
        color: styles.color,
        background: styles.bg,
        border: `1px solid ${styles.border}`,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: styles.color,
          flexShrink: 0,
        }}
      />
      {status}
    </span>
  );
}

export default StatusBadge;
