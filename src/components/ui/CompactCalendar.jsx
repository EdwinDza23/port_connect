import { useState } from "react";
import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";

export default function CompactCalendar({ inspectionDates, selectedDate, onDateSelect }) {
  const { C } = useTheme();
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2, 1)); // March 2026

  const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = [];

  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const monthName = currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const hasInspectionOnDate = (day) => {
    const dateStr = `2026-03-${String(day).padStart(2, "0")}`;
    return inspectionDates.includes(dateStr);
  };

  const isSelectedDate = (day) => {
    if (!selectedDate || !day) return false;
    const dateStr = `2026-03-${String(day).padStart(2, "0")}`;
    return selectedDate === dateStr;
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: 14, padding: "16px 12px",
      background: C.bg2, borderRadius: 12, border: `1px solid ${C.b2}`, height: "fit-content"
    }}>
      {/* Header with Navigation */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button
          onClick={goToPreviousMonth}
          style={{
            background: "transparent", border: "none", cursor: "pointer", padding: "4px 8px",
            borderRadius: 6, color: C.t3, transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}
          onMouseEnter={(e) => { e.target.style.background = C.bg1; e.target.style.color = C.t1; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = C.t3; }}
        >
          <Ic n="chevronLeft" s={16} />
        </button>
        <h3 style={{ fontSize: 13, fontWeight: 700, color: C.t1, margin: 0, textAlign: "center", flex: 1 }}>
          {monthName}
        </h3>
        <button
          onClick={goToNextMonth}
          style={{
            background: "transparent", border: "none", cursor: "pointer", padding: "4px 8px",
            borderRadius: 6, color: C.t3, transition: "all 0.2s",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}
          onMouseEnter={(e) => { e.target.style.background = C.bg1; e.target.style.color = C.t1; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = C.t3; }}
        >
          <Ic n="chevronRight" s={16} />
        </button>
      </div>

      {/* Day Headers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 4 }}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            style={{
              fontSize: 10, fontWeight: 700, color: C.t3, textAlign: "center", padding: "6px 0",
              textTransform: "uppercase", letterSpacing: "0.5px"
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 3 }}>
        {days.map((day, idx) => {
          const hasInspection = day && hasInspectionOnDate(day);
          const isSelected = day && isSelectedDate(day);

          return (
            <button
              key={idx}
              onClick={() => day && onDateSelect(`2026-03-${String(day).padStart(2, "0")}`)}
              style={{
                padding: "8px 0", borderRadius: 6, fontSize: 12, fontWeight: 600,
                border: isSelected ? `2px solid ${C.blue}` : "1px solid transparent",
                background: isSelected ? C.accentMid : hasInspection ? C.bg3 : "transparent",
                color: !day ? "transparent" : isSelected ? C.blue : hasInspection ? C.t1 : C.t2,
                cursor: day ? "pointer" : "default",
                transition: "all 0.15s",
                position: "relative",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                if (day && !isSelected) {
                  e.target.style.background = C.bg3;
                  e.target.style.color = C.t1;
                }
              }}
              onMouseLeave={(e) => {
                if (day && !isSelected) {
                  e.target.style.background = hasInspection ? C.bg3 : "transparent";
                  e.target.style.color = hasInspection ? C.t1 : C.t2;
                }
              }}
            >
              {day}
              {hasInspection && !isSelected && (
                <div style={{
                  position: "absolute", bottom: 2, width: 4, height: 4,
                  background: C.blue, borderRadius: "50%"
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ marginTop: 8, paddingTop: 12, borderTop: `1px solid ${C.b1}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <div style={{
            width: 12, height: 12, borderRadius: 4, background: C.bg3,
            border: `1px solid ${C.b2}`
          }} />
          <span style={{ fontSize: 11, color: C.t3 }}>Has inspections</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 12, height: 12, borderRadius: 4, background: C.accentMid,
            border: `2px solid ${C.blue}`
          }} />
          <span style={{ fontSize: 11, color: C.t3 }}>Selected date</span>
        </div>
      </div>
    </div>
  );
}
