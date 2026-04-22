import { useState, useMemo } from "react";
import { useTheme } from "../../constants/ThemeContext";
import { SCHEDULED_INSPECTIONS } from "../../data/mockData";
import CompactCalendar from "./CompactCalendar";
import InspectionTimeline from "./InspectionTimeline";

export default function InspectionScheduler() {
  const { C } = useTheme();
  const [selectedDate, setSelectedDate] = useState("2026-03-25"); // Default to March 25 (has inspections)

  // Extract all unique dates that have inspections
  const inspectionDates = useMemo(() => {
    return Array.from(new Set(SCHEDULED_INSPECTIONS.map((i) => i.date))).sort();
  }, []);

  // Get inspections for selected date
  const selectedDateInspections = useMemo(() => {
    if (!selectedDate) return [];
    return SCHEDULED_INSPECTIONS.filter((i) => i.date === selectedDate).sort(
      (a, b) => a.time.localeCompare(b.time)
    );
  }, [selectedDate]);

  return (
    <div style={{
      display: "flex", gap: 16, height: "100%", width: "100%",
      padding: "20px", background: C.bg1
    }}>
      {/* LEFT PANEL: Compact Calendar (30%) */}
      <div style={{ width: "30%", minWidth: 280, maxWidth: 350, overflow: "auto" }}>
        <CompactCalendar
          inspectionDates={inspectionDates}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
        />
      </div>

      {/* DIVIDER */}
      <div style={{ width: "1px", background: C.b2, margin: "0 8px" }} />

      {/* RIGHT PANEL: Inspection Timeline (70%) */}
      <div style={{ flex: 1, minWidth: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <InspectionTimeline
          inspections={selectedDateInspections}
          selectedDate={selectedDate}
        />
      </div>

      <style>{`
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: ${C.b2};
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${C.b1};
        }
      `}</style>
    </div>
  );
}
