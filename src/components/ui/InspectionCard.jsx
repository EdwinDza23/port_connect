import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";
import { Btn } from "./primitives";

export default function InspectionCard({ inspection, onReschedule, onAssign, onComplete }) {
  const { C } = useTheme();

  const statusColors = {
    "Pending": { bg: "#FEF3C7", color: "#D97706", icon: "clock" },
    "Approved": { bg: "#DCFCE7", color: "#16A34A", icon: "check" },
    "Closed": { bg: "#F3F4F6", color: "#6B7280", icon: "checkCircle" },
    "Open": { bg: "#DBEAFE", color: "#2563EB", icon: "alert" },
  };

  const status = inspection.status || "Pending";
  const statusConfig = statusColors[status] || statusColors.Pending;

  const formatTime = (time) => {
    if (!time) return "Time TBD";
    return time.slice(0, 5); // Format HH:MM
  };

  return (
    <div
      style={{
        padding: "14px 16px", borderRadius: 10, border: `1px solid ${C.b2}`,
        background: C.bg1, transition: "all 0.2s", cursor: "default",
        display: "flex", flexDirection: "column", gap: 12
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = C.b1;
        e.currentTarget.style.boxShadow = `0 4px 12px rgba(0,0,0,0.08)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = C.b2;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Header: Vessel & Status */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, color: C.t1, margin: "0 0 4px 0" }}>
            {inspection.vessel}
          </h4>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{
              fontSize: 11, fontWeight: 600, color: C.blue, background: C.accentMid,
              padding: "3px 8px", borderRadius: 4
            }}>
              {inspection.type}
            </span>
            <span style={{ fontSize: 11, color: C.t3 }}>
              <Ic n="mapPin" s={12} style={{ marginRight: 3, verticalAlign: "middle" }} />
              {inspection.location}
            </span>
          </div>
        </div>
        <div style={{
          padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600,
          background: statusConfig.bg, color: statusConfig.color,
          display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap"
        }}>
          <Ic n={statusConfig.icon} s={14} />
          {status}
        </div>
      </div>

      {/* Details Row */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12,
        padding: "10px 0", borderTop: `1px solid ${C.b2}`, borderBottom: `1px solid ${C.b2}`
      }}>
        <div>
          <div style={{ fontSize: 10, color: C.t3, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>
            Time
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>
            {formatTime(inspection.time)}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 10, color: C.t3, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>
            Inspector
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>
            {inspection.inspector}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 10, color: C.t3, fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>
            Location
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.t1 }}>
            {inspection.port}, {inspection.country}
          </div>
        </div>
      </div>

      {/* Inline Actions */}
      <div style={{ display: "flex", gap: 8 }}>
        <Btn
          variant="ghost"
          size="sm"
          icon="calendar"
          onClick={onReschedule}
          style={{ flex: 1 }}
        >
          Reschedule
        </Btn>
        <Btn
          variant="ghost"
          size="sm"
          icon="user"
          onClick={onAssign}
          style={{ flex: 1 }}
        >
          Assign
        </Btn>
        {status === "Approved" && (
          <Btn
            variant="ghost"
            size="sm"
            icon="checkCircle"
            onClick={onComplete}
            style={{ flex: 1 }}
          >
            Complete
          </Btn>
        )}
      </div>
    </div>
  );
}
