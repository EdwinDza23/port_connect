import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../constants/ThemeContext";

// ─── Drag handle icon ────────────────────────────────────────────────────────
function DragHandle({ color }) {
  return (
    <svg width={14} height={14} viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, cursor: "grab" }}>
      {[2, 6, 10].map(y => (
        <g key={y}>
          <circle cx={4} cy={y} r={1.2} fill={color} />
          <circle cx={9} cy={y} r={1.2} fill={color} />
        </g>
      ))}
    </svg>
  );
}

// ─── Checkbox ────────────────────────────────────────────────────────────────
function Checkbox({ checked, disabled, indeterminate, onChange, C }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate]);

  return (
    <div style={{ position: "relative", width: 16, height: 16, flexShrink: 0 }}>
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        style={{ position: "absolute", opacity: 0, width: "100%", height: "100%", cursor: disabled ? "not-allowed" : "pointer", margin: 0 }}
      />
      <div style={{
        width: 16, height: 16, borderRadius: C.radius4,
        border: `1.5px solid ${disabled ? C.b3 : checked || indeterminate ? C.accent : C.b3}`,
        background: disabled ? C.bg4 : checked || indeterminate ? C.accent : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s", pointerEvents: "none",
      }}>
        {!disabled && indeterminate && (
          <svg width={8} height={2} viewBox="0 0 8 2"><rect width={8} height={2} rx={1} fill="#fff" /></svg>
        )}
        {!disabled && !indeterminate && checked && (
          <svg width={9} height={7} viewBox="0 0 9 7" fill="none">
            <path d="M1 3.5L3.5 6L8 1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
}

// ─── Main ColumnManager ───────────────────────────────────────────────────────
/**
 * Props:
 *   columns        – array of { key, label, fixed? }
 *   visibility     – { [key]: boolean }
 *   order          – [key, key, ...]
 *   onChange(vis)  – called when visibility changes
 *   onReorder(ord) – called when order changes
 */
export default function ColumnManager({ columns, visibility, order, onChange, onReorder }) {
  const { C } = useTheme();
  const [open, setOpen] = useState(false);
  const [dragOver, setDragOver] = useState(null);
  const dragKey = useRef(null);
  const panelRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const optional = order
    .map(k => columns.find(c => c.key === k))
    .filter(Boolean);

  const optionalKeys   = optional.map(c => c.key);
  const visibleCount   = optionalKeys.filter(k => visibility[k]).length;
  const allChecked     = visibleCount === optionalKeys.length;
  const noneChecked    = visibleCount === 0;
  const indeterminate  = !allChecked && !noneChecked;

  const toggle = (key) => onChange({ ...visibility, [key]: !visibility[key] });

  const toggleAll = () => {
    const next = {};
    optionalKeys.forEach(k => { next[k] = !allChecked; });
    onChange({ ...visibility, ...next });
  };

  const reset = () => {
    const defaults = {};
    columns.forEach(c => { defaults[c.key] = c.defaultVisible !== false; });
    onChange(defaults);
    onReorder(columns.map(c => c.key));
  };

  // Drag-and-drop reorder (optional columns only)
  const onDragStart = (key) => { dragKey.current = key; };
  const onDragEnter = (key) => { if (dragKey.current !== key) setDragOver(key); };
  const onDragEnd   = () => {
    if (dragKey.current && dragOver) {
      const from = order.indexOf(dragKey.current);
      const to   = order.indexOf(dragOver);
      if (from !== -1 && to !== -1) {
        const next = [...order];
        next.splice(from, 1);
        next.splice(to, 0, dragKey.current);
        onReorder(next);
      }
    }
    dragKey.current = null;
    setDragOver(null);
  };

  // ── Styles ──────────────────────────────────────────────────────────────────
  const S = {
    wrap: {
      position: "relative", display: "inline-block",
    },
    triggerBtn: {
      display: "inline-flex", alignItems: "center", gap: 7,
      padding: "6px 14px", borderRadius: C.radius12, fontSize: 12, fontWeight: 600,
      cursor: "pointer", border: open ? `1.5px solid ${C.accent}` : `1px solid ${C.b3}`,
      background: open ? C.accentMid : "transparent",
      color: open ? C.blue : C.t2, transition: "all 0.15s",
    },
    panel: {
      position: "absolute", top: "calc(100% + 8px)", left: 0, zIndex: 99999,
      width: 300, borderRadius: C.radius12,
      background: C.bg2, border: `1px solid ${C.b2}`,
      boxShadow: `0 8px 32px rgba(0,0,0,0.28), 0 2px 8px rgba(0,0,0,0.18)`,
      overflow: "hidden",
      animation: "fadeUp 0.18s ease both",
    },
    panelHeader: {
      padding: "14px 16px 12px",
      borderBottom: `1px solid ${C.b1}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    },
    sectionLabel: {
      padding: "10px 16px 6px",
      fontSize: 10, fontWeight: 700, color: C.t4,
      textTransform: "uppercase", letterSpacing: 1.1,
    },
    row: (isDragOver) => ({
      display: "flex", alignItems: "center", gap: 10,
      padding: "8px 16px", cursor: "pointer",
      background: isDragOver ? C.accentSoft : "transparent",
      borderTop: isDragOver ? `1px dashed ${C.accent}` : "1px solid transparent",
      transition: "background 0.1s",
      userSelect: "none",
    }),
    rowLabel: (disabled) => ({
      flex: 1, fontSize: 13, fontWeight: 500,
      color: disabled ? C.t3 : C.t1,
    }),
    footer: {
      padding: "10px 16px",
      borderTop: `1px solid ${C.b1}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    },
    resetBtn: {
      fontSize: 12, fontWeight: 600, color: C.t3, background: "none",
      border: "none", cursor: "pointer",
      padding: "4px 0",
    },
    countBadge: {
      fontSize: 11, fontWeight: 700, color: C.t3,
    },
  };

  return (
    <div style={S.wrap} ref={panelRef}>
      {/* Trigger */}
      <button style={{...S.triggerBtn, padding: "8px", borderRadius: C.radius6}} onClick={() => setOpen(o => !o)} title="Manage Columns">
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16v16H4z M12 4v16M4 12h16" />
        </svg>
      </button>

      {/* Panel */}
      {open && (
        <div style={S.panel}>
          {/* Header */}
          <div style={S.panelHeader}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: C.t1 }}>Manage Columns</div>
              <div style={{ fontSize: 11.5, color: C.t3, marginTop: 2 }}>
                {visibleCount} of {columns.length} visible
              </div>
            </div>
            {/* Select All toggle */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11.5, color: C.t3 }}>All</span>
              <Checkbox
                checked={allChecked}
                indeterminate={indeterminate}
                onChange={toggleAll}
                C={C}
              />
            </div>
          </div>

          <div style={{ maxHeight: 340, overflowY: "auto" }}>
            {optional.map(col => (
              <div
                key={col.key}
                draggable
                onDragStart={() => onDragStart(col.key)}
                onDragEnter={() => onDragEnter(col.key)}
                onDragEnd={onDragEnd}
                onDragOver={e => e.preventDefault()}
                style={S.row(dragOver === col.key)}
                onClick={() => toggle(col.key)}
              >
                <DragHandle color={C.t4} />
                <Checkbox checked={!!visibility[col.key]} onChange={() => toggle(col.key)} C={C} />
                <span style={S.rowLabel(false)}>{col.label}</span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div style={S.footer}>
            <button style={S.resetBtn} onClick={reset}>↺ Reset to Default</button>
            <span style={S.countBadge}>{visibleCount} shown</span>
          </div>
        </div>
      )}
    </div>
  );
}
