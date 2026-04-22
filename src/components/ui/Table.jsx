import { useState } from "react";
import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";

// PillsBar for pills inside the table frame
export function PillsBar({ options, active, onChange }) {
  const { C } = useTheme();
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: "8px 0 0 0" }}>
      {options.map(o => (
        <button
          key={o}
          onClick={() => onChange(o)}
          style={{
            padding: "6px 18px",
            borderRadius: 18,
            fontSize: 13,
            fontWeight: active === o ? 700 : 500,
            background: active === o ? C.accent : C.bg2,
            color: active === o ? "#fff" : C.t2,
            border: `1.5px solid ${active === o ? C.accent : C.b2}`,
            boxShadow: active === o ? `0 2px 8px ${C.accent}40` : "none",
            cursor: "pointer",
            transition: "all 0.18s",
          }}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

// TableContainer now supports headerControls (column editor, searchbar, pills)
export function TableContainer({ children, style = {}, headerControls }) {
  const { C } = useTheme();
  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.bg1} 80%, ${C.accent}08 100%)`,
      border: `2.5px solid ${C.accent}`,
      borderRadius: 18,
      overflow: "hidden",
      boxShadow: `0 6px 32px ${C.accent}18, 0 2px 8px ${C.accent}10`,
      padding: 0,
      ...style,
    }}>
      {headerControls && (
        <div style={{
          display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap",
          padding: "18px 18px 0 18px", borderBottom: `1.5px solid ${C.b2}`,
          background: C.bg1, zIndex: 2,
        }}>
          {headerControls}
        </div>
      )}
      <div style={{ padding: 18, paddingTop: headerControls ? 12 : 18 }}>
        {children}
      </div>
    </div>
  );
}

export function Table({ children, style = {} }) {
  return (
    <table style={{
      width: "100%",
      borderCollapse: "collapse",
      ...style,
    }}>
      {children}
    </table>
  );
}

export function Th({ children, style = {} }) {
  const { C } = useTheme();
  return (
    <th style={{
      padding: "13px 16px", 
      fontSize: 12, 
      fontWeight: 600, 
      color: C.tableHeaderText, 
      textAlign: "left", 
      letterSpacing: "0.05em", 
      textTransform: "uppercase",
      borderBottom: `2px solid #88B6DD`, 
      background: C.tableHeaderBg, 
      whiteSpace: "nowrap", 
      position: "sticky", 
      top: 0, 
      zIndex: 10,
      ...style,
    }}>
      {children}
    </th>
  );
}


export function Td({ children, style = {} }) {
  const { C } = useTheme();
  return (
    <td style={{
      padding: "12px 16px",
      fontSize: 13,
      color: C.t2,
      borderBottom: `1px solid ${C.tableBorder}`,
      verticalAlign: "middle",
      ...style,
    }}>
      {children}
    </td>
  );
}

export function TR({ children, onClick, even }) {
  const { C } = useTheme();
  const [hov, setHov] = useState(false);

  const baseBg = even ? C.bg2 : C.bg1;
  const hoverBg = C.tableRowHover;

  return (
    <tr
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? hoverBg : baseBg,
        cursor: onClick ? "pointer" : "default",
        transition: "background 0.12s ease",
        boxShadow: hov ? `inset 3px 0 0 ${C.tertiary}` : "none",
      }}
    >
      {children}
    </tr>
  );
}

export function DropFilter({ label, value, options, onChange, C }) {
  if (!C) return null; // Defensive check for C
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {label && <span style={{ fontSize: 12, color: C.t3, fontWeight: 500, whiteSpace: "nowrap" }}>{label}:</span>}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          fontSize: 12, fontWeight: 500, color: C.t1, background: C.bg2,
          border: `1px solid ${C.b2}`, borderRadius: C.radius6, padding: "5px 10px",
          cursor: "pointer", outline: "none", appearance: "none",
          paddingRight: 24, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%238FA3C8' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat", backgroundPosition: "right 8px center",
        }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export function FilterBar({ options, active, onChange, counts }) {
  const { C, isDark } = useTheme();

  const COLOR_MAP = {
    "All":                   [C.accent,  C.accentMid],
    "Valid":                 [C.green,   C.greenBg],
    "Active":                [C.green,   C.greenBg],
    "Closed":                [C.green,   C.greenBg],
    "Completed":             [C.green,   C.greenBg],
    "Open":                  [C.red,     C.redBg],
    "Overdue":               [C.red,     C.redBg],
    "Expired":               [C.red,     C.redBg],
    "Due Soon":              [C.amber,   C.amberBg],
    "EXP 90 Days":           ["#F97316", "rgba(249,115,22,0.12)"],
    "EXP 180 Days":          ["#EAB308", "rgba(234,179,8,0.12)"],
    "Upcoming":              [C.blue,    C.blueBg],
    "Approved":              [C.blue,    C.blueBg],
    "Plan Accepted":         [C.blue,    C.blueBg],
    "Pending Approval":      [C.amber,   C.amberBg],
    "Pending Cost Approval": [C.amber,   C.amberBg],
    "Downgraded":            [C.teal,    C.tealBg],
  };

  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {options.map(o => {
        const isActive = active === o;
        const [col, fill] = COLOR_MAP[o] || [C.t3, C.bg3];
        return (
          <button key={o} onClick={() => onChange(o)} style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "6px 14px",
            borderRadius: 20,
            fontSize: 12, fontWeight: isActive ? 600 : 500,
            cursor: "pointer",
            transition: "all 0.2s ease",
            background: isActive ? col : "transparent",
            border: `1.5px solid ${col}`,
            color: isActive ? "#fff" : col,
            boxShadow: isActive ? `0 2px 8px ${col}40` : "none",
          }}
            onMouseEnter={e => { 
              if (!isActive) { 
                e.currentTarget.style.background = col + "08";
                e.currentTarget.style.borderColor = col;
              } 
            }}
            onMouseLeave={e => { 
              if (!isActive) { 
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = col;
              } 
            }}
          >
            {o}
            {counts?.[o] !== undefined && (
              <span style={{
                background: isActive ? "rgba(255,255,255,0.3)" : col + "15",
                color: isActive ? "#fff" : col,
                fontSize: 10, fontWeight: 600,
                padding: "2px 6px", borderRadius: 12,
                transition: "all 0.2s ease",
              }}>
                {counts[o]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SearchBox({ value, onChange, category, onCategoryChange, placeholder = "Search..." }) {
  const { C, isDark } = useTheme();
  return (
    <div style={{
      display: "flex", alignItems: "center", minWidth: 240, flex: 1,
      background: C.bg2,
      border: `1px solid ${C.b2}`,
      borderRadius: C.radius12,
      overflow: "hidden", transition: "all 0.2s ease",
      boxShadow: C.shadowSm,
    }}>
      {onCategoryChange && (
        <>
          <div style={{ position: "relative", minWidth: 140 }}>
            <select
              value={category || "Vessel"}
              onChange={e => onCategoryChange(e.target.value)}
              style={{
                width: "100%", padding: "10px 36px 10px 16px", background: C.bg3,
                border: "none", fontSize: 13.5, fontWeight: 600, color: C.t1, 
                outline: "none", cursor: "pointer", appearance: "none",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = C.bg2; }}
              onMouseLeave={e => { e.currentTarget.style.background = C.bg3; }}
              onFocus={e => { e.currentTarget.style.background = C.bg2; }}
              onBlur={e => { e.currentTarget.style.background = C.bg3; }}
            >
              <option value="Vessel">Vessel Search</option>
              <option value="IMO">IMO Search</option>
              <option value="Inspection Type">Inspection Type</option>
              <option value="Deficiency Status">Deficiency Status</option>
            </select>
            <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
              <Ic n="chevronDown" s={14} c={C.t3} />
            </div>
          </div>
          <div style={{ width: 1, height: 20, background: C.b2, opacity: 0.6 }} />
        </>
      )}
      <div style={{ padding: "0 14px", display: "flex", alignItems: "center", flex: 1 }}>
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width: "100%", padding: "10px 0", background: "transparent",
            border: "none", fontSize: 13, color: C.t1, outline: "none",
          }}
        />
        <div style={{ marginLeft: 8, display: "flex", alignItems: "center" }}>
          {value ? (
            <button
              onClick={() => onChange("")}
              title="Clear search"
              style={{
                background: "transparent", border: "none", cursor: "pointer",
                padding: "4px", display: "flex", alignItems: "center",
                opacity: 0.7, transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.transform = "scale(1.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = 0.7; e.currentTarget.style.transform = "scale(1)"; }}
            >
              <Ic n="x" s={14} c={C.t1} />
            </button>
          ) : (
            <div style={{ opacity: 0.9, padding: "4px" }}>
              <Ic n="search" s={15} c={C.iconGray} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
