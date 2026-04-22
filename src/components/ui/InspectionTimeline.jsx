import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";
import InspectionCard from "./InspectionCard";

export default function InspectionTimeline({ inspections, selectedDate }) {
  const { C } = useTheme();

  // Count inspections by status
  const statusCounts = {
    Pending: inspections.filter((i) => i.status === "Pending").length,
    Approved: inspections.filter((i) => i.status === "Approved").length,
    Closed: inspections.filter((i) => i.status === "Closed").length,
    Open: inspections.filter((i) => i.status === "Open").length,
  };

  const totalInspections = inspections.length;

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "All Dates";
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" });
  };

  const handleReschedule = (inspection) => {
    console.log("Reschedule:", inspection);
    // TODO: Open reschedule modal
  };

  const handleAssign = (inspection) => {
    console.log("Assign:", inspection);
    // TODO: Open assign modal
  };

  const handleComplete = (inspection) => {
    console.log("Complete:", inspection);
    // TODO: Mark as complete
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 16 }}>
      {/* Summary Header */}
      <div style={{
        padding: "16px", borderRadius: 10, border: `1px solid ${C.b2}`,
        background: C.bg2, display: "flex", flexDirection: "column", gap: 12
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: C.t1, margin: 0 }}>
              Inspection Timeline
            </h3>
            <p style={{ fontSize: 12, color: C.t3, margin: "4px 0 0 0" }}>
              {formatDateDisplay(selectedDate)}
            </p>
          </div>
          <div style={{
            fontSize: 28, fontWeight: 700, color: C.blue,
            background: C.accentMid, width: 56, height: 56,
            borderRadius: 10, display: "flex", alignItems: "center",
            justifyContent: "center"
          }}>
            {totalInspections}
          </div>
        </div>

        {/* Status Breakdown */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10,
          paddingTop: 12, borderTop: `1px solid ${C.b1}`
        }}>
          {[
            { label: "Pending", count: statusCounts.Pending, color: "#FFA500" },
            { label: "Approved", count: statusCounts.Approved, color: "#22C55E" },
            { label: "Closed", count: statusCounts.Closed, color: "#6B7280" },
            { label: "Open", count: statusCounts.Open, color: "#3B82F6" },
          ].map((stat) => (
            <div key={stat.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%", background: stat.color
              }} />
              <div>
                <div style={{ fontSize: 11, color: C.t3, fontWeight: 600 }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.t1 }}>
                  {stat.count}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inspections List */}
      <div style={{
        flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10,
        paddingRight: 8
      }}>
        {inspections.length === 0 ? (
          <div style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 12, padding: "40px 20px",
            background: C.bg2, borderRadius: 10, border: `1px dashed ${C.b2}`
          }}>
            <Ic n="calendar" s={32} c={C.t4} />
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: C.t2, margin: "0 0 4px 0" }}>
                No inspections scheduled
              </p>
              <p style={{ fontSize: 12, color: C.t3, margin: 0 }}>
                Select a date with inspections to view details
              </p>
            </div>
          </div>
        ) : (
          inspections.map((inspection) => (
            <InspectionCard
              key={inspection.id}
              inspection={inspection}
              onReschedule={() => handleReschedule(inspection)}
              onAssign={() => handleAssign(inspection)}
              onComplete={() => handleComplete(inspection)}
            />
          ))
        )}
      </div>
    </div>
  );
}
